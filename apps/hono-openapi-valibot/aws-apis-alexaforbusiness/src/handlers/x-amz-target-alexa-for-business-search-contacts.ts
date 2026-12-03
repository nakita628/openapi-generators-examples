import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SearchContactsResponseSchema, SearchContactsRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchContactsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchContacts',
  describeRoute({
    operationId: 'SearchContacts',
    description:
      'Searches contacts and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchContactsResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.SearchContacts'),
    }),
  ),
  validator('json', SearchContactsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
