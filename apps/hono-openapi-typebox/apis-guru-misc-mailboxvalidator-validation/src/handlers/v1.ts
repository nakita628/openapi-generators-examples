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

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  describeRoute({
    description:
      'The Single Validation API does validation on a single email address and returns all the validation results in either JSON or XML format.',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': {
                value:
                  '{"email_address":"","domain":"","is_free":"","is_syntax":"","is_domain":"","is_smtp":"","is_verified":"","is_server_down":"","is_greylisted":"","is_disposable":"","is_suppressed":"","is_role":"","is_high_risk":"","is_catchall":"","mailboxvalidator_score":"","time_taken":0,"status":"","credits_available":"","error_code":"100","error_message":"Missing parameter."}',
              },
            },
            schema: resolver(toStandardSchemaV1(Type.String())),
          },
        },
        description: 'single email validation response',
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        email: Type.String(),
        key: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
