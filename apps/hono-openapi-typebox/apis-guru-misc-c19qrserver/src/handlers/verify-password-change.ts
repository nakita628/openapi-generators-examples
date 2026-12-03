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

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  describeRoute({
    description:
      'Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n',
    responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
    summary: 'Used for resetting your password when you forgot it',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        guid: Type.Optional(
          Type.String({
            description: 'The password reset code',
            examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          }),
        ),
        password: Type.Optional(
          Type.String({ description: 'The new password', examples: ['hunter3'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
