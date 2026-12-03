import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BillingCyclesResponseSchema, ExceptionSchema } from '../components'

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

export const billingCyclesHandler = new Hono().get(
  '/billingCycles',
  describeRoute({
    description: 'An endpoint to obtain information on the previous 12 billing cycles.',
    operationId: 'getBillingCycles',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  billingCycleArray: [
                    '2023-01-10to2023-02-09',
                    '2022-12-10to2022-01-09',
                    '2022-11-10to2022-12-09',
                  ],
                  object: 'BillingCyclesResponse',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(BillingCyclesResponseSchema)),
          },
        },
        description: 'OK',
      },
      '500': {
        content: {
          'application/json': {
            examples: {
              Internal_Server_Error: {
                value: {
                  code: 'UN500',
                  details: 'Something went wrong. Please retry again later.',
                  message: 'INTERNAL_SERVER_ERROR',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Get all the previous 12 billing cycles.',
    tags: ['Usage API'],
  }),
  (c) => { throw new Error('Not implemented') },
)
