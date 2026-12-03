import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BalanceTransferRequestSchema,
  BalanceTransferResponseSchema,
  DefaultErrorResponseEntitySchema,
} from '../components'

export const balanceTransfersHandler = new Hono().post(
  '/balanceTransfers',
  describeRoute({
    tags: ['Balance transfers'],
    summary: 'Performs a balance transfer',
    description:
      'Performs a balance transfer between merchant accounts. The following conditions must be met before you can successfully transfer balances:\n* The source and destination merchant accounts must be under the same company account and legal entity.\n* The source merchant account must have sufficient funds.\n* The source and destination merchant accounts must have at least one common processing currency.\\n\\n\nWhen sending multiple API requests with the same source and destination merchant accounts, send the requests sequentially and *not* in parallel. Some requests may not be processed if the requests are sent in parallel.\n',
    operationId: 'post-balanceTransfers',
    responses: {
      '200': {
        description: 'OK - The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BalanceTransferResponseSchema)),
            examples: {
              'Response code 200: balance transfer created.': {
                summary: 'Response code 200: balance transfer created.',
                description: 'Response code 200: balance transfer created.',
                value: { createdAt: '2025-10-27T07:06:15+00:00', pspReference: '993617895204576J' },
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
          },
        },
      },
      '422': {
        description: 'Unprocessable Content - A request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(BalanceTransferRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
