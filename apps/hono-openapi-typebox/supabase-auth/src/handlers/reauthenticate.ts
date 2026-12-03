import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RateLimitResponseResponse, BadRequestResponseResponse } from '../components'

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

export const reauthenticateHandler = new Hono().post(
  '/reauthenticate',
  describeRoute({
    summary:
      'Reauthenticates the possession of an email or phone number for the purpose of password change.',
    description:
      "For a password to be changed on a user account, the user's email or phone number needs to be confirmed before they are allowed to set a new password. This requirement is configurable. This API sends a confirmation email or SMS message. A nonce in this message can be provided in `PUT /user` to change the password on the account.\n",
    tags: ['user'],
    security: [{ APIKeyAuth: [], UserAuth: [] }],
    responses: {
      '200': {
        description: "A One-Time Password was sent to the user's email or phone.",
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
      },
      '400': BadRequestResponseResponse,
      '429': RateLimitResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
