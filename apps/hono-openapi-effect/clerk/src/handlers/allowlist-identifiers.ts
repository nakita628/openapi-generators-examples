import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  AllowlistIdentifierListResponse,
  AllowlistIdentifierResponse,
} from '../components'

export const allowlistIdentifiersHandler = new Hono()
  .get(
    '/allowlist_identifiers',
    describeRoute({
      operationId: 'ListAllowlistIdentifiers',
      summary: 'List all identifiers on the allow-list',
      description: 'Get a list of all identifiers allowed to sign up to an instance',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': AllowlistIdentifierListResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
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
  .post(
    '/allowlist_identifiers',
    describeRoute({
      operationId: 'CreateAllowlistIdentifier',
      summary: 'Add identifier to the allow-list',
      description: 'Create an identifier allowed to sign up to an instance',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': AllowlistIdentifierResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            identifier: Schema.String.annotate({
              description:
                'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
            }),
            notify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
              {
                description:
                  'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
              },
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['identifier', 'notify'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allowlist_identifiers/:identifier_id',
    describeRoute({
      operationId: 'DeleteAllowlistIdentifier',
      summary: 'Delete identifier from allow-list',
      description: 'Delete an identifier from the instance allow-list',
      tags: ['Allow-list / Block-list'],
      responses: {
        '200': DeletedObjectResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
