import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SearchNetworkProfilesResponseSchema,
  SearchNetworkProfilesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessSearchNetworkProfilesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
  describeRoute({
    operationId: 'SearchNetworkProfiles',
    description:
      'Searches network profiles and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchNetworkProfilesResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.SearchNetworkProfiles'),
    }),
  ),
  validator('json', SearchNetworkProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
