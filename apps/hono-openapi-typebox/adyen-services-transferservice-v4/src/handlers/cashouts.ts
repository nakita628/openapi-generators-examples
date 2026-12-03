import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CashOutSchema, CashOutInfoSchema, DefaultErrorResponseEntitySchema } from '../components'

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

export const cashoutsHandler = new Hono().post(
  '/cashouts',
  describeRoute({
    tags: ['CashOut'],
    summary: 'Initiate a cashout',
    description:
      'Initiates a [cashout](https://docs.adyen.com/platforms/cash-out-instantly) request.',
    operationId: 'post-cashouts',
    responses: {
      '200': {
        description: 'OK - The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CashOutSchema)),
            examples: {
              'instruct-cashout': {
                summary: 'Cashout initiated successfully',
                description: 'The response returned when a cashout is successfully instructed.',
                value: {
                  id: 'CO00000000000000000000001',
                  instructingBalanceAccountId: 'BA00000000000000000000001',
                  amount: { currency: 'EUR', value: 50000 },
                  counterparty: { transferInstrumentId: 'SE00000000000000000000001' },
                  description: 'Cashout to bank account',
                  referenceForBeneficiary: 'CASHOUT-REF-001',
                  fee: { amount: { currency: 'EUR', value: 500 } },
                  transfers: [
                    {
                      id: '400F6060JMB1I0AB',
                      type: 'cashoutRepayment',
                      amount: { currency: 'EUR', value: 50500 },
                    },
                    {
                      id: '400F6060JMB1I0AA',
                      type: 'cashoutFee',
                      amount: { currency: 'EUR', value: 500 },
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad Request - The request is malformed or is not in the expected format.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '401': {
        description: 'Unauthorized - The API credential used in the request is invalid.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '403': {
        description: 'Forbidden - The API credential does not have the right permissions.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '404': {
        description: 'Not Found - The requested resource was not found.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - A request validation error.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '429': {
        description: 'Too Many Requests - Request rate limit exceeded.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '500': {
        description:
          'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(CashOutInfoSchema)),
  (c) => { throw new Error('Not implemented') },
)
