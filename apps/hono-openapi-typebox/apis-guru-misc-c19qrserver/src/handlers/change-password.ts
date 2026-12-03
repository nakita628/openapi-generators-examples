import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UnauthorizedResponse } from '../components'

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

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  describeRoute({
    description: 'Pass in your old password and your new password',
    responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
    summary: 'Used for changing your password',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        old_password: Type.Optional(
          Type.String({ description: 'The old (current) password', examples: ['hunter3'] }),
        ),
        password: Type.Optional(
          Type.String({ description: 'The new password', examples: ['hunter4'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
