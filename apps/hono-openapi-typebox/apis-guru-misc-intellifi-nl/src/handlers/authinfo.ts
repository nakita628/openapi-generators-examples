import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UrlSchema } from '../components'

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

export const authinfoHandler = new Hono().get(
  '/authinfo',
  describeRoute({
    operationId: 'getAuthinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  api_key_id: Type.Optional(
                    Type.String({
                      description:
                        'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
                      examples: ['5b7d6cbd7503c445552a1664'],
                    }),
                  ),
                  auth_method: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('user_session'),
                        Type.Literal('internal'),
                        Type.Literal('static_api_key'),
                      ],
                      { description: 'What kind of authentication was used' },
                    ),
                  ),
                  authenticated: Type.Optional(
                    Type.Boolean({ description: 'Whether or not you are authenticated' }),
                  ),
                  permissions: Type.Optional(
                    Type.Object({
                      mutate: Type.Optional(
                        Type.Boolean({
                          description: 'Whether or not this session can mutate resources',
                        }),
                      ),
                    }),
                  ),
                  url: Type.Optional(UrlSchema),
                  user_id: Type.Optional(
                    Type.String({
                      description:
                        'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
                      examples: ['5b7d6cbd7503c445552a1664'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'A JSON object containing the authentication information',
      },
    },
    summary: 'Authentication information',
    tags: ['authinfo'],
  }),
  (c) => { throw new Error('Not implemented') },
)
