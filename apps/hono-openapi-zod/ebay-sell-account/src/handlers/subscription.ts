import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SubscriptionResponseSchema } from '../components'

export const subscriptionHandler = new Hono().get(
  '/subscription',
  describeRoute({
    description:
      'This method retrieves a list of subscriptions associated with the seller account.',
    operationId: 'getSubscription',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SubscriptionResponseSchema) } },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '20400': { category: 'REQUEST', description: 'Invalid request', domain: 'API_ACCOUNT' },
            '20403': {
              category: 'REQUEST',
              description: 'Invalid {fieldName}. {additionalInfo}',
              domain: 'API_ACCOUNT',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '20500': {
              category: 'APPLICATION',
              description: 'System error.',
              domain: 'API_ACCOUNT',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.account',
          'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
        ],
      },
    ],
    tags: ['subscription'],
  }),
  validator(
    'query',
    z.object({ limit: z.string().exactOptional(), continuation_token: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
