import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListEndpointsOutputSchema, ListEndpointsInputSchema } from '../components'

export const xAmzTargetSageMakerListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEndpoints',
  describeRoute({
    operationId: 'ListEndpoints',
    description: 'Lists endpoints.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEndpointsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListEndpoints'",
    }),
  ),
  validator('json', ListEndpointsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
