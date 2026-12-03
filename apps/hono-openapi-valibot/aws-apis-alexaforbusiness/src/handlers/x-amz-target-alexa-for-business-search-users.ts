import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SearchUsersResponseSchema, SearchUsersRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
  describeRoute({
    operationId: 'SearchUsers',
    description: 'Searches users and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchUsersResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.SearchUsers'),
    }),
  ),
  validator('json', SearchUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
