import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AlexaForBusiness.SearchNetworkProfiles'",
    }),
  ),
  validator('json', SearchNetworkProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
