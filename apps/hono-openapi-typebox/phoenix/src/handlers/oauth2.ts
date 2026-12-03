import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema } from '../components'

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

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/:idp_name/login',
    describeRoute({
      summary: 'Login',
      operationId: 'login_oauth2__idp_name__login_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idp_name: Type.String({ pattern: '[a-z0-9_]+', minLength: 1 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ returnUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/:idp_name/login',
    describeRoute({
      summary: 'Login',
      operationId: 'login_oauth2__idp_name__login_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idp_name: Type.String({ pattern: '[a-z0-9_]+', minLength: 1 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ returnUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/:idp_name/tokens',
    describeRoute({
      summary: 'Create Tokens',
      operationId: 'create_tokens_oauth2__idp_name__tokens_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idp_name: Type.String({ pattern: '[a-z0-9_]+', minLength: 1 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.String(),
          code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          error_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'cookie',
      toStandardSchemaV1(
        Type.Object({
          'phoenix-oauth2-state': Type.String(),
          'phoenix-oauth2-login-context': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'phoenix-oauth2-nonce': Type.String(),
          'phoenix-oauth2-code-verifier': Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
