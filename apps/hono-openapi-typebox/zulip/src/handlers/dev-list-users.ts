import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonSuccessBaseSchema } from '../components'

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

export const devListUsersHandler = new Hono().get(
  '/dev_list_users',
  describeRoute({
    operationId: 'dev-list-users',
    summary: 'List users (development only)',
    tags: ['authentication'],
    description:
      'Get a list of all, non-bot users in a [Zulip development\nserver](https://zulip.readthedocs.io/en/latest/development/overview.html).\nThis endpoint is used by mobile developers to fetch users for the\ndevelopment login flow.\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
    security: [],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  JsonSuccessBaseSchema,
                  Type.Object(
                    {
                      result: Type.Optional(Type.Any()),
                      msg: Type.Optional(Type.Any()),
                      ignored_parameters_unsupported: Type.Optional(Type.Any()),
                      direct_admins: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              email: Type.Optional(
                                Type.String({ description: 'The email of the dev admin user.\n' }),
                              ),
                              realm_url: Type.Optional(
                                Type.String({
                                  description: "The URL of the dev admin user's organization.\n",
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          { description: 'A list of administrators in the development server.\n' },
                        ),
                      ),
                      direct_users: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              email: Type.Optional(
                                Type.String({ description: 'The email of the dev user.\n' }),
                              ),
                              realm_url: Type.Optional(
                                Type.String({
                                  description: "The URL of the dev user's organization.\n",
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          { description: 'A list of non-admin users in the development server.\n' },
                        ),
                      ),
                    },
                    {
                      additionalProperties: false,
                      examples: [
                        {
                          msg: '',
                          result: 'success',
                          direct_admins: [
                            { email: 'iago@zulip.com', realm_url: 'http://localhost:9991' },
                          ],
                          direct_users: [
                            { email: 'hamlet@zulip.com', realm_url: 'http://localhost:9991' },
                          ],
                        },
                      ],
                    },
                  ),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
