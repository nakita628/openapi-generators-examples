import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const passwordForgottenHandler = new Hono()
  .get(
    '/password_forgotten',
    describeRoute({
      operationId: 'getPasswordForgotten',
      responses: { '200': { description: 'getPasswordForgottenForm' } },
      tags: ['all', 'password_forgotten'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten',
    describeRoute({
      operationId: 'postPasswordForgotten',
      responses: { '200': { description: 'askForPasswordResetViaForm' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          login: Type.Optional(Type.String()),
          drop_tokens: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ testerpass: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'getPasswordForgottenKey',
      responses: { '200': { description: 'confirmPasswordResetRequest' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'postPasswordForgottenKey',
      responses: { '200': { description: 'resetPasswordForgotten' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ pass: Type.Optional(Type.String()), pass2: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
