import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    auto_away: Type.Optional(Type.Boolean()),
                    connection_count: Type.Optional(Type.Integer()),
                    last_activity: Type.Optional(Type.Integer()),
                    manual_away: Type.Optional(Type.Boolean()),
                    ok: DefsOkTrueSchema,
                    online: Type.Optional(Type.Boolean()),
                    presence: Type.String(),
                  },
                  {
                    description:
                      'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
                  },
                ),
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
              toStandardSchemaV1(
                Type.Object(
                  { error: Type.String(), ok: DefsOkFalseSchema },
                  {
                    additionalProperties: Type.Object({}),
                    description: 'Schema for error response users.getPresence method',
                  },
                ),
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
    toStandardSchemaV1(Type.Object({ token: Type.String(), user: Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
