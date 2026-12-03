import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { FlatErrorResponseSchema, UserDetailsSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    description: 'Get details about the current authenticated User.\n',
    operationId: 'getAuthenticatedUser',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsSchema)) },
        },
        description: 'Current user details',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
          },
        },
        description: 'Error',
      },
    },
    security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
    summary: 'Get current user profile',
    tags: ['Account'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        onlyId: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
