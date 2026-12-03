import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SearchProfilesResponseSchema, SearchProfilesRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchProfilesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
  describeRoute({
    operationId: 'SearchProfiles',
    description: 'Searches room profiles and lists the ones that meet a set of filter criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchProfilesResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.SearchProfiles'),
    }),
  ),
  validator('json', SearchProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
