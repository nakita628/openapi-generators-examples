import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmailTokenSchema,
  PasswordSchema,
  BadRequestErrorMessageResponse,
  SuccessMessageResponse,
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

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  describeRoute({
    responses: { '200': SuccessMessageResponse, '400': BadRequestErrorMessageResponse },
    security: [],
    summary: 'Reset password after asking for a reset (with the token sent by email).\n',
    tags: ['Password Reset'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        confpassword: Type.Intersect([
          Type.Any({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ]),
        password: Type.Intersect([Type.Any({ description: 'New user password' }), PasswordSchema]),
        token: EmailTokenSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
