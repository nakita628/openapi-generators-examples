import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AlexaForBusiness.ListConferenceProviders'),
    }),
  ),
  validator('json', ListConferenceProvidersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
