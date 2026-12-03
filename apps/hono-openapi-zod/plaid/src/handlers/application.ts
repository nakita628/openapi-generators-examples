import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  PlaidErrorSchema,
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
} from '../components'

export const applicationHandler = new Hono().post(
  '/application/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'Retrieve information about a Plaid application',
    operationId: 'applicationGet',
    description:
      'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
    responses: {
      '200': {
        description: 'success',
        content: { 'application/json': { schema: resolver(ApplicationGetResponseSchema) } },
      },
      default: {
        description: 'Error response.',
        content: { 'application/json': { schema: resolver(PlaidErrorSchema) } },
      },
    },
  }),
  validator('json', ApplicationGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
