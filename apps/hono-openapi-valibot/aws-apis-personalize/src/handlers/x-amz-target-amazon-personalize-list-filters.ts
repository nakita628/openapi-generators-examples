import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonPersonalize.ListFilters'),
    }),
  ),
  validator('json', ListFiltersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
