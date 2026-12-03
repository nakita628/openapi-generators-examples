import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserInfoGetResponseSchema } from '../components'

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

export const userinfoHandler = new Hono().get(
  '/userinfo',
  describeRoute({
    summary: 'Return the identity of the authenticated user (OIDC UserInfo)',
    tags: ['OAuth2'],
    operationId: 'UserInfoGet',
    responses: {
      '200': {
        description: 'Response',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UserInfoGetResponseSchema)) },
        },
      },
      '403': {
        description: 'Operation not allowed',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(Type.String()),
                  errors: Type.Optional(
                    Type.Array(
                      Type.Object({
                        message: Type.Optional(Type.String()),
                        error_code: Type.Optional(
                          Type.Literal('request_forbidden', {
                            description: 'request_forbidden: Not authorized to view the request',
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
