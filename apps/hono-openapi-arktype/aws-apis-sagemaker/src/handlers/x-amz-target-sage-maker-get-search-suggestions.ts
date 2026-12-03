import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.GetSearchSuggestions'",
    }),
  ),
  validator('json', GetSearchSuggestionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
