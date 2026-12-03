import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AlexaForBusiness.SearchContacts'),
    }),
  ),
  validator('json', SearchContactsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
