import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) },
        },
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
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PayoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
