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

export const startPhoneNumberAuthHandler = new Hono().post(
  '/start_phone_number_auth',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              beingThrottled: {
                value: { is_blocked: false, number_of_attempts_remaining: 3, success: true },
              },
              failure: { value: { error_message: '', is_blocked: false, success: false } },
              phoneBlocked: { value: { is_blocked: true, success: true } },
              success: { value: { error_message: null, is_blocked: false, success: true } },
              throttled: {
                value: {
                  error_message:
                    'Our systems have detected high usage of this feature from your account. Please try again later.',
                  success: false,
                },
              },
            },
          },
        },
        description: 'success',
      },
    },
    summary: 'Starts phone number auth.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
