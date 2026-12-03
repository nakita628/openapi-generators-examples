import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetTerminalsUnderAccountRequestSchema,
  GetTerminalsUnderAccountResponseSchema,
  ServiceErrorSchema,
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

export const getTerminalsUnderAccountHandler = new Hono().post(
  '/getTerminalsUnderAccount',
  describeRoute({
    tags: ['General'],
    summary: 'Get the list of terminals',
    description:
      'Returns a list of payment terminals associated with a company account, merchant account, or store. The response shows whether the terminals are in the inventory, or in-store (ready for boarding or already boarded).\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
    deprecated: true,
    operationId: 'post-getTerminalsUnderAccount',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              getTerminalsCompany: {
                $ref: '#/components/examples/post-getTerminalsUnderAccount-getTerminalsCompany-200',
              },
              getTerminalsMerchant: {
                $ref: '#/components/examples/post-getTerminalsUnderAccount-getTerminalsMerchant-200',
              },
              getTerminalsStore: {
                $ref: '#/components/examples/post-getTerminalsUnderAccount-getTerminalsStore-200',
              },
            },
            schema: resolver(toStandardSchemaV1(GetTerminalsUnderAccountResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(GetTerminalsUnderAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
