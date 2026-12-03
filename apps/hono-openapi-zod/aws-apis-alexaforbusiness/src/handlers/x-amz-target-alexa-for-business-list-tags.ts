import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AlexaForBusiness.ListTags'),
    }),
  ),
  validator('json', ListTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
