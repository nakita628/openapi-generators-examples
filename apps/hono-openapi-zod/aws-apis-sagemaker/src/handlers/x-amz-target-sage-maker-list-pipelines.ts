import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListPipelinesResponseSchema, ListPipelinesRequestSchema } from '../components'

export const xAmzTargetSageMakerListPipelinesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelines',
  describeRoute({
    operationId: 'ListPipelines',
    description: 'Gets a list of pipelines.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPipelinesResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ListPipelines'),
    }),
  ),
  validator('json', ListPipelinesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
