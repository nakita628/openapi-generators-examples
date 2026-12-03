import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListPipelines'",
    }),
  ),
  validator('json', ListPipelinesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
