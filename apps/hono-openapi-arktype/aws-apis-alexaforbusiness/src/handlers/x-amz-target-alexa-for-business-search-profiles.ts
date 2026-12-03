import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AlexaForBusiness.SearchProfiles'",
    }),
  ),
  validator('json', SearchProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
