import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PasswordResetConfirmSchema } from '../components'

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

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  describeRoute({
    operationId: 'password_reset_confirm_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(PasswordResetConfirmSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(PasswordResetConfirmSchema)),
          },
        },
        description: '',
      },
    },
    tags: ['password_reset_confirm'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PasswordResetConfirmSchema)),
  validator('form', toStandardSchemaV1(PasswordResetConfirmSchema)),
  (c) => { throw new Error('Not implemented') },
)
