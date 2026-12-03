import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AlexaForBusiness.ListConferenceProviders'),
    }),
  ),
  validator('json', ListConferenceProvidersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
