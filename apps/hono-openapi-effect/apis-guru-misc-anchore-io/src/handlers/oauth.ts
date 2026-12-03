import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ApiErrorResponseSchema, TokenResponseSchema } from '../components'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  describeRoute({
    description:
      'Request a jwt token for subsequent operations, this request is authenticated with normal HTTP auth',
    operationId: 'get_oauth_token',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenResponseSchema)) },
        },
        description: 'Resulting JWT token',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
          },
        },
        description: 'Internal error',
      },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('anonymous')),
        ).annotate({ description: 'The type of client used for the OAuth token' }),
        grant_type: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('password')),
        ).annotate({ description: 'OAuth Grant type for token' }),
        password: Schema.optionalKey(
          Schema.String.annotate({ description: 'Password for corresponding user' }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({ description: 'User to assign OAuth token to' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
