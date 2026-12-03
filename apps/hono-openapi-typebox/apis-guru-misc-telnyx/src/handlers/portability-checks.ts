import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PortabilityCheckResponseResponse } from '../components'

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

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  describeRoute({
    description: 'Runs a portability check, returning the results immediately.',
    operationId: 'postPortabilityCheck',
    responses: {
      '201': PortabilityCheckResponseResponse,
      '401': { description: 'Unauthorized' },
      '422': { description: 'Unprocessable entity. Check message field in response for details.' },
    },
    summary: 'Run a portability check',
    tags: ['Phone Number Porting'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The list of +E.164 formatted phone numbers to check for portability',
            examples: [['+13035550000', '+13035550001', '+13035550002']],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
