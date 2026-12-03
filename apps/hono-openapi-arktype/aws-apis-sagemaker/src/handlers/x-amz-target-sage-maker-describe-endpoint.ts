import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DescribeEndpointOutputSchema, DescribeEndpointInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEndpoint',
  describeRoute({
    operationId: 'DescribeEndpoint',
    description: 'Returns the description of an endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEndpointOutputSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'SageMaker.DescribeEndpoint'",
    }),
  ),
  validator('json', DescribeEndpointInputSchema),
  (c) => { throw new Error('Not implemented') },
)
