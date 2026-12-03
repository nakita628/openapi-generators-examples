import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListFiltersResponseSchema,
  ListFiltersRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListFiltersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListFilters',
  describeRoute({
    operationId: 'ListFilters',
    description: 'Lists all filters that belong to a given dataset group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListFiltersResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.ListFilters'",
    }),
  ),
  validator('json', ListFiltersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
