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

export const completePhoneNumberAuthHandler = new Hono().post(
  '/complete_phone_number_auth',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              success: {
                value: {
                  access_token: '<jwt>',
                  auth_token: '<auth_token>',
                  is_onboarding: true,
                  is_verified: true,
                  is_waitlisted: true,
                  refresh_token: '<jwt>',
                  success: true,
                  user_profile: { name: null, photo_url: null, user_id: 1234, username: null },
                },
              },
            },
          },
        },
        description: 'success',
      },
    },
    summary: 'Call phone number auth.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
