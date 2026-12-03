import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetSearchSuggestionsResponseSchema,
  GetSearchSuggestionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerGetSearchSuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetSearchSuggestions',
  describeRoute({
    operationId: 'GetSearchSuggestions',
    description:
      'An auto-complete API for the search functionality in the SageMaker console. It returns suggestions of possible matches for the property name to use in <code>Search</code> queries. Provides suggestions for <code>HyperParameters</code>, <code>Tags</code>, and <code>Metrics</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSearchSuggestionsResponseSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.GetSearchSuggestions'),
    }),
  ),
  validator('json', GetSearchSuggestionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
