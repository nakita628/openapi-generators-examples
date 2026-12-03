import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { InterestSchema, PinterestLibErrorSchema } from '../components'

export const usersHandler = new Hono().get(
  '/users/:username/interests/follow',
  describeRoute({
    operationId: 'user_account/followed_interests',
    summary: 'List following interests',
    description: "Get a list of a user's following interests in one place.",
    responses: {
      '200': {
        description: 'The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  items: Schema.Array(InterestSchema),
                }),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'The request could not be understood by the server due to unexpected data.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '401': {
        description: 'Authentication is required and has either failed or not been provided.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '403': {
        description:
          'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '404': {
        description: 'The requested resource could not be found on this server.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '429': {
        description:
          'The user has sent too many requests in a given amount of time and is being rate limited.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
    },
    security: [
      { pinterest_oauth2: ['user_accounts:read'] },
      { client_credentials: ['user_accounts:read'] },
    ],
    tags: ['user_account'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ username: Schema.String.check(Schema.isPattern(/(?!^\d+$)^.+$/)) }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        bookmark: Schema.optionalKey(Schema.String),
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
