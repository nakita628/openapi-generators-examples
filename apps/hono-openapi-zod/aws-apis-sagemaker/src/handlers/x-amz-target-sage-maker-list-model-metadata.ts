import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListModelMetadataResponseSchema, ListModelMetadataRequestSchema } from '../components'

export const xAmzTargetSageMakerListModelMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelMetadata',
  describeRoute({
    operationId: 'ListModelMetadata',
    description:
      'Lists the domain, framework, task, and model name of standard machine learning models found in common model zoos.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListModelMetadataResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ListModelMetadata'),
    }),
  ),
  validator('json', ListModelMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
