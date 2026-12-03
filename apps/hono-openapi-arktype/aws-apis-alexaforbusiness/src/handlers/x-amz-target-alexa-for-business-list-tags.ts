import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ListTagsResponseSchema,
  ListTagsRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListTagsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListTags',
  describeRoute({
    operationId: 'ListTags',
    description: 'Lists all tags for the specified resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.ListTags'",
    }),
  ),
  validator('json', ListTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
