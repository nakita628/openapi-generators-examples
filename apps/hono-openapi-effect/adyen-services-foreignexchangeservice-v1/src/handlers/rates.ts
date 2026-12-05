import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CalculateRateRequestSchema,
  CalculateRateResponseSchema,
  DefaultErrorResponseEntitySchema,
} from '../components'

export const ratesHandler = new Hono().post(
  '/rates/calculate',
  describeRoute({
    tags: ['Rates'],
    summary: 'Calculate amount in a different currency',
    description:
      'Returns the calculated amounts and rates required to convert the currency of a transaction.',
    operationId: 'post-rates-calculate',
    responses: {
      '200': {
        description: 'Successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CalculateRateResponseSchema)),
            examples: {
              calculate: {
                summary: 'Amount calculated in a different currency',
                description:
                  'The response returned when you calculate an amount in a different currency.',
                value: {
                  exchangeCalculations: [
                    {
                      type: 'splitPayment',
                      exchangeSide: 'buy',
                      sourceAmount: { value: 112300, currency: 'CZK' },
                      targetAmount: { value: 4480, currency: 'EUR' },
                      appliedExchangeRate: 0.039893143366,
                    },
                    {
                      type: 'splitRefund',
                      exchangeSide: 'sell',
                      sourceAmount: { value: 24000, currency: 'CZK' },
                      targetAmount: { value: 992, currency: 'USD' },
                      appliedExchangeRate: 0.0413333333333,
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'calculate-401': {
                summary: 'Unauthorized',
                description: 'Authentication failed.',
                value: {
                  type: 'https://docs.adyen.com/errors/unauthorized',
                  title: 'Unauthorized',
                  status: 401,
                  errorCode: '00_401',
                },
              },
            },
          },
        },
      },
      '403': {
        description: 'Forbidden',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'calculate-403': {
                summary: 'Forbidden',
                description:
                  "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                value: {
                  type: 'https://docs.adyen.com/errors/forbidden',
                  errorCode: '00_403',
                  title: 'Forbidden',
                  detail: "User doesn't have access to all token policy resources",
                  requestId: 'd42c493b5176df89e51516c6060cc34c',
                  status: 403,
                },
              },
            },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'calculate-422': {
                summary: 'Bad request',
                description:
                  'Response returned when request parsing has failed or some request fields were invalid.',
                value: {
                  type: 'https://docs.adyen.com/errors/unprocessable-entity',
                  errorCode: '999_422_000',
                  title: 'Validation failure',
                  detail: 'Input data validation failed',
                  requestId: '0890cfb8f4278217bd457b49ce572265',
                  status: 422,
                  invalidFields: [
                    {
                      name: 'exchangeCalculations[0].sourceAmount.currency',
                      message: 'The currency is invalid.',
                      value: 'EURO',
                    },
                    {
                      name: 'exchangeCalculations[0].sourceAmount.value',
                      message: "The value can't be negative.",
                      value: '-100',
                    },
                  ],
                },
              },
            },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(CalculateRateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
