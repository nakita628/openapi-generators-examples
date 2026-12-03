import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SearchAddressBooksResponseSchema, SearchAddressBooksRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchAddressBooksHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
  describeRoute({
    operationId: 'SearchAddressBooks',
    description:
      'Searches address books and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchAddressBooksResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.SearchAddressBooks'",
    }),
  ),
  validator('json', SearchAddressBooksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
