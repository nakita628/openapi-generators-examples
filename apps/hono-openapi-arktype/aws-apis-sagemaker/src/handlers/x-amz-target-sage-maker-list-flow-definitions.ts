import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListFlowDefinitionsResponseSchema, ListFlowDefinitionsRequestSchema } from '../components'

export const xAmzTargetSageMakerListFlowDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
  describeRoute({
    operationId: 'ListFlowDefinitions',
    description: 'Returns information about the flow definitions in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListFlowDefinitionsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListFlowDefinitions'",
    }),
  ),
  validator('json', ListFlowDefinitionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
