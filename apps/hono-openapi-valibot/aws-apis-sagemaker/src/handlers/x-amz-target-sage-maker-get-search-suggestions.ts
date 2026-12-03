import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.GetSearchSuggestions'),
    }),
  ),
  validator('json', GetSearchSuggestionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
