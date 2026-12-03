import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    describeRoute({
      description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { '0': { value: '{"result":"","error":""}' } },
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Get verification response',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tran_id: Type.String(),
          key: Type.String(),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          otp: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    describeRoute({
      description:
        'Send an SMS with verification code and a custom message for authentication purpose.',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { '0': { value: '{"tran_id":"","credits_remaining":"0","error":""}' } },
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'send verification response',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          country_code: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          tel: Type.String(),
          key: Type.String(),
          mesg: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
