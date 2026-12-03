import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SecureSendPolicySchema,
  SecureSendCreateBodySchema,
  SecureSendCreatedSchema,
  SecureSendLinkSchema,
  SecureSendRevokedSchema,
  SecureSendProblemSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  ApiDisabledResponse,
  RateLimitedResponse,
} from '../components'

export const secureSendHandler = new Hono()
  .get(
    '/secureSend/policy',
    describeRoute({
      operationId: 'secureSendPolicy',
      summary: 'Secure Send policy for API clients',
      description:
        'Instance limits and options a client needs to build its Secure Send form. Always 200: hide the item action when enabled or item_send_allowed is false, and the note action when note_send_allowed is false. Not counted as user activity.',
      responses: {
        '200': {
          description: 'Policy',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendPolicySchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
        '503': ApiDisabledResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secureSend/create',
    describeRoute({
      operationId: 'secureSendCreate',
      summary: 'Create a Secure Send link for an item or a note',
      description:
        'Creates a limited-view, expiring link to a snapshot of an item the caller can read (type item, the default) or to a note whose content the caller supplies (type note, requires the note sends setting), with the same policy, audit and email delivery as the web interface. Requires the read right, one-time view links and the secure_send_api_enabled setting. The returned url is a bearer secret: never log it, and send the passphrase through another channel. No Idempotency-Key support: a lost response leaves at most one unused link, which expires on its own. Error responses carry a machine-readable reason member.',
      responses: {
        '201': {
          description: 'Link created',
          headers: {
            'Cache-Control': {
              description: 'Always no-store',
              schema: { type: 'string', const: 'no-store' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendCreatedSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request (reason invalid_payload: body, types, unknown member, member of the other send type, note above note_max_bytes, Idempotency-Key header or query-string parameters), recipient (reason invalid_email) or note without a secret nor a text (reason empty_note)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description:
            'Item not readable by the caller or administrator account (reason not_allowed), note sends disabled (reason notes_not_allowed), email invitations disabled (reason email_not_allowed), or read right missing (no reason member)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '404': {
          description: 'Item not found or deleted (reason not_found)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '405': MethodNotAllowedResponse,
        '422': {
          description:
            'Refused on substance: passphrase_required, cannot_decrypt (retry once the background task has distributed the item keys), totp_unusable, email_requires_https',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '429': {
          description:
            'Email invitation quota reached (reason email_rate_limited: 10 per sender per rolling hour), or API rate limit',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
          headers: {
            'Retry-After': {
              description: 'Present only when the API rate limiter answered (no reason member)',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          description: 'Internal error (reason server_error); details are logged server-side only',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '503': {
          description:
            'Secure Send disabled for API clients (reason secure_send_disabled), email delivery not configured (email_not_configured), public address misconfigured (invalid_public_url), or API disabled (no reason member)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SecureSendCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secureSend/list',
    describeRoute({
      operationId: 'secureSendList',
      summary: "List the caller's Secure Send links",
      description:
        "The caller's links, created through the web or the API, that can still be opened or are suspended by a policy, newest first. Expired, exhausted and blocked links, and item links whose item the caller can no longer read, are left out. Never returns a link URL, which the server does not keep. Requires the read right only; does not depend on secure_send_api_enabled, so a client can find links to revoke. Empty while one-time view links are off.",
      responses: {
        '200': {
          description: "The caller's links (empty array when none)",
          headers: {
            'X-Total-Count': { $ref: '#/components/headers/X-Total-Count' },
            'Cache-Control': {
              description: 'Always no-store',
              schema: { type: 'string', const: 'no-store' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SecureSendLinkSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid limit or offset, or another query-string parameter (reason invalid_payload)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': {
          description: 'Internal error (reason server_error); details are logged server-side only',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '503': ApiDisabledResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secureSend/revoke',
    describeRoute({
      operationId: 'secureSendRevoke',
      summary: "Revoke one of the caller's Secure Send links",
      description:
        'Deletes a link the caller created, through the web or the API, and records a revoked event in the Secure Send audit journal. Requires the read right only, like create. Available whatever the Secure Send settings, like the web: removing a link only narrows exposure. A link that does not exist and a link of another user both answer 404 not_found, so a retry after a lost response also answers 404: treat it as revoked. No Idempotency-Key support.',
      responses: {
        '200': {
          description: 'Link revoked',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendRevokedSchema)),
            },
          },
        },
        '400': {
          description:
            'Missing or invalid id, other query-string parameter, or Idempotency-Key header (reason invalid_payload)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description: 'No link with this id belongs to the caller (reason not_found)',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': {
          description:
            'Internal error (reason server_error): the link is kept; details are logged server-side only',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(SecureSendProblemSchema)),
            },
          },
        },
        '503': ApiDisabledResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
