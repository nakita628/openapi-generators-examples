import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AlexaForBusiness.SearchContacts'",
    }),
  ),
  validator('json', SearchContactsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
