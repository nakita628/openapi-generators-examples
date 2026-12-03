import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  SessionListResponse,
  SessionResponse,
  PaymentRequiredResponse,
  SessionRefreshResponse,
  ReverificationResponse,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    describeRoute({
      operationId: 'GetSessionList',
      tags: ['Sessions'],
      summary: 'List all sessions',
      description:
        'Returns a list of sessions matching the provided criteria.\nThe sessions are returned sorted by creation date, with the newest sessions appearing first.\n\nNote: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.\n\n**Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however\nmoving forward at least one of `client_id` or `user_id` parameters should be provided.',
      responses: {
        '200': SessionListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      v.object({
        client_id: v.optional(v.string()),
        user_id: v.optional(v.string()),
        status: v.optional(
          v.picklist(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked']),
        ),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    describeRoute({
      operationId: 'createSession',
      tags: ['Sessions'],
      summary: 'Create a new active session',
      description:
        'Create a new active session for the provided user ID.\n\n**This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend,\nwe recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.',
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        active_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the organization to set as active for this session'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id',
    describeRoute({
      operationId: 'GetSession',
      tags: ['Sessions'],
      summary: 'Retrieve a session',
      description: 'Retrieve the details of a session',
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:session_id',
    describeRoute({
      operationId: 'UpdateSession',
      tags: ['Sessions'],
      summary: 'Update a session',
      description:
        "Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.\n\n`expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.\n\nOnly active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.\n\nTake the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.\n\nRequires a plan that includes custom session duration.",
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        expire_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    describeRoute({
      operationId: 'RefreshSession',
      tags: ['Sessions'],
      summary: 'Refresh a session',
      description:
        'Refreshes a session by creating a new session token. A 401 is returned when there\nare validation errors, which signals the SDKs to fall back to the handshake flow.',
      responses: {
        '200': SessionRefreshResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        expired_token: v.pipe(
          v.string(),
          v.description(
            'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
          ),
        ),
        request_origin: v.pipe(v.string(), v.description('The origin of the request.')),
        request_headers: v.optional(
          v.pipe(v.nullable(v.any()), v.description('The headers of the request.')),
        ),
        format: v.pipe(
          v.optional(v.nullable(v.picklist(['token', 'cookie'])), 'token'),
          v.description('The format of the response.'),
        ),
        request_originating_ip: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The IP address of the request.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    describeRoute({
      operationId: 'GetReverification',
      tags: ['Sessions'],
      summary: 'Retrieve a reverification',
      description:
        "Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids).\n",
      responses: {
        '200': ReverificationResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string(), reverification_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    describeRoute({
      operationId: 'RevokeSession',
      tags: ['Sessions'],
      summary: 'Revoke a session',
      description:
        'Sets the status of a session as "revoked", which is an unauthenticated state.\nIn multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.',
      responses: {
        '200': SessionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        reset_device_trust: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
          ),
        ),
        reset_client_trust: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    describeRoute({
      operationId: 'CreateSessionToken',
      tags: ['Sessions'],
      summary: 'Create a session token',
      description: 'Creates a session JSON Web Token (JWT) based on a session.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ object: v.literal('token'), jwt: v.string() })),
              ),
            },
          },
        },
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          expires_in_seconds: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('Use this parameter to override the default session token lifetime.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    describeRoute({
      operationId: 'CreateSessionTokenFromTemplate',
      tags: ['Sessions'],
      summary: 'Create a session token from a JWT template',
      description:
        'Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ object: v.literal('token'), jwt: v.string() })),
              ),
            },
          },
        },
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ session_id: v.string(), template_name: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          expires_in_seconds: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('Use this parameter to override the JWT lifetime.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
