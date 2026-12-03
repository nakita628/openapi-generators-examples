import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListEndpointConfigsOutputSchema, ListEndpointConfigsInputSchema } from '../components'

export const xAmzTargetSageMakerListEndpointConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEndpointConfigs',
  describeRoute({
    operationId: 'ListEndpointConfigs',
    description: 'Lists endpoint configurations.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEndpointConfigsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListEndpointConfigs'",
    }),
  ),
  validator('json', ListEndpointConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
