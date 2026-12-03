import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListConferenceProvidersResponseSchema,
  ListConferenceProvidersRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListConferenceProvidersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
  describeRoute({
    operationId: 'ListConferenceProviders',
    description: 'Lists conference providers under a specific AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListConferenceProvidersResponseSchema) },
        },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AlexaForBusiness.ListConferenceProviders'",
    }),
  ),
  validator('json', ListConferenceProvidersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
