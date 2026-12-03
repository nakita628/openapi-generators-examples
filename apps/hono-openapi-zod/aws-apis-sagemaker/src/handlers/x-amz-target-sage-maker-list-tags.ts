import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListTagsOutputSchema, ListTagsInputSchema } from '../components'

export const xAmzTargetSageMakerListTagsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTags',
  describeRoute({
    operationId: 'ListTags',
    description: 'Returns the tags for the specified SageMaker resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsOutputSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ListTags'),
    }),
  ),
  validator('json', ListTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
