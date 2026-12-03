import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListModelMetadata'",
    }),
  ),
  validator('json', ListModelMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
