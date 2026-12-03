import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  describeRoute({
    description: 'Gets user presence information.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.getPresence',
    },
    operationId: 'users_getPresence',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, presence: 'active' } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  auto_away: Schema.optionalKey(Schema.Boolean),
                  connection_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  last_activity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  manual_away: Schema.optionalKey(Schema.Boolean),
                  ok: DefsOkTrueSchema,
                  online: Schema.optionalKey(Schema.Boolean),
                  presence: Schema.String,
                }).annotate({
                  description:
                    'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
                }),
              ),
            ),
          },
        },
        description:
          'When requesting information for a different user, this method just returns the current presence (either `active` or `away`).',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({ error: Schema.String, ok: DefsOkFalseSchema }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'ok'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  )
                  .annotate({ description: 'Schema for error response users.getPresence method' }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['users'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, user: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
