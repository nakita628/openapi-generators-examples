import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, NewPasswordSchema } from '../components'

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

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password',
    describeRoute({
      description: 'Creates a password reset token',
      operationId: 'createPasswordResetToken',
      responses: {
        '201': { description: 'created' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a password reset token',
      tags: ['PasswordResetTokens'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reset-password',
    describeRoute({
      description: 'Resets current user password.',
      operationId: 'resetPassword',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NewPasswordSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Reset current user password',
      tags: ['PasswordResetTokens'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
