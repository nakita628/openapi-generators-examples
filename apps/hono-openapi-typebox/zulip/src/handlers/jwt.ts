import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserBaseSchema, JsonSuccessBaseSchema } from '../components'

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

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  describeRoute({
    operationId: 'jwt-fetch-api-key',
    summary: 'Fetch an API key (JWT)',
    tags: ['authentication'],
    description:
      'This API endpoint is used by clients to implement JSON Web Token\n(JWT) authentication. Given a JWT identifying a Zulip user, it\nreturns a Zulip API key that the client can use to make requests\nas the user.\n\n!!! warn ""\n\n    **Note:** This endpoint is only useful for Zulip servers/organizations\n    with [JSON web token authentication][prod-jwt-auth] enabled.\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to manage API keys manually.\n\n**Changes**: New in Zulip 7.0 (feature level 160).\n\n[prod-jwt-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#json-web-tokens-jwt\n',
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
                      api_key: Type.String({
                        description:
                          'The API key that can be used to authenticate as the requested user.\n',
                      }),
                      email: Type.String({
                        description: 'The email address of the user who owns the API key.\n',
                      }),
                      user: Type.Optional(
                        Type.Intersect(
                          [
                            UserBaseSchema,
                            Type.Object(
                              {
                                user_id: Type.Optional(Type.Any()),
                                delivery_email: Type.Optional(
                                  Type.Union([Type.Any(), Type.Null()]),
                                ),
                                email: Type.Optional(Type.Any()),
                                full_name: Type.Optional(Type.Any()),
                                date_joined: Type.Optional(Type.Any()),
                                is_active: Type.Optional(Type.Any()),
                                is_owner: Type.Optional(Type.Any()),
                                is_admin: Type.Optional(Type.Any()),
                                is_guest: Type.Optional(Type.Any()),
                                is_bot: Type.Optional(Type.Any()),
                                bot_type: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                                bot_owner_id: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                                role: Type.Optional(Type.Any()),
                                timezone: Type.Optional(Type.Any()),
                                avatar_url: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                                avatar_version: Type.Optional(Type.Any()),
                                is_imported_stub: Type.Optional(Type.Any()),
                              },
                              { additionalProperties: false },
                            ),
                          ],
                          {
                            description:
                              'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
                          },
                        ),
                      ),
                    },
                    {
                      additionalProperties: false,
                      examples: [
                        {
                          api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
                          email: 'hamlet@zulip.com',
                          msg: '',
                          result: 'success',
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
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String({
          description:
            'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
          ],
        }),
        include_profile: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
