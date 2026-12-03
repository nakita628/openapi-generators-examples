import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('AlexaForBusiness.SearchAddressBooks'),
    }),
  ),
  validator('json', SearchAddressBooksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
