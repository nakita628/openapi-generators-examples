import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
} from '../components'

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

export const userauthHandler = new Hono()
  .post(
    '/userauth',
    describeRoute({
      summary: 'Authenticate user',
      tags: ['Users'],
      operationId: 'UserAuth',
      description: '<p>Authenticate user and return token for following authorizations</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserAuthResponseSchema)) },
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
                            Type.Literal('user_deactivated', {
                              description:
                                'user_deactivated: Your account has been temporary suspended. Please contact your organization admin.',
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
    }),
    validator('json', toStandardSchemaV1(UserAuthRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userauth/login_options',
    describeRoute({
      summary: 'Get available login options',
      tags: ['Users'],
      operationId: 'UserAuthLoginOptions',
      description: '<p>Get available user login options</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAuthLoginOptionsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserAuthLoginOptionsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
