import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListModelMetadata'),
    }),
  ),
  validator('json', ListModelMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
