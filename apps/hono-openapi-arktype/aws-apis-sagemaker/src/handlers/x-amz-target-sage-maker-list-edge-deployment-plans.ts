import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListEdgeDeploymentPlansResponseSchema,
  ListEdgeDeploymentPlansRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListEdgeDeploymentPlansHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
  describeRoute({
    operationId: 'ListEdgeDeploymentPlans',
    description: 'Lists all edge deployment plans.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListEdgeDeploymentPlansResponseSchema) },
        },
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
      'x-amz-target': "'SageMaker.ListEdgeDeploymentPlans'",
    }),
  ),
  validator('json', ListEdgeDeploymentPlansRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
