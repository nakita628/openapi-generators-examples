import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AlexaForBusiness.SearchNetworkProfiles'),
    }),
  ),
  validator('json', SearchNetworkProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
