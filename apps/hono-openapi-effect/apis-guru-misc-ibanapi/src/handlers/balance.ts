import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  BalanceResponseSchema,
} from '../components'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    description: 'Returns the account balance and expiry',
    operationId: 'getBalance',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BalanceResponseSchema)),
          },
        },
        description: 'SUCCESS',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
        },
        description: 'Your balance is exhausted or bad request',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
        },
        description: 'Package expired or account was blocked',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
        },
        description: 'Invalid API Key',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
        },
        description: 'API key is missing',
      },
    },
    security: [{ api_key_security: [] }],
    summary: 'Get Account Balance',
    tags: ['IBANAPI'],
  }),
  (c) => { throw new Error('Not implemented') },
)
