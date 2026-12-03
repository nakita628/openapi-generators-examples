import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PayoutRequestSchema,
  ResourceIdSchema,
  TransactionSchema,
  ConflictResponse,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const payoutsHandler = new Hono().post(
  '/payouts',
  describeRoute({
    description: 'Create a transaction of type `credit`.\n',
    operationId: 'PostPayout',
    responses: {
      '201': {
        content: { 'application/json': { schema: resolver(TransactionSchema) } },
        description: 'Transaction was created.',
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '409': ConflictResponse,
      '422': ValidationErrorResponse,
    },
    summary: 'Create a credit transaction',
    tags: ['Transactions'],
  }),
  validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  validator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
