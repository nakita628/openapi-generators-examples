import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeEndpointConfigOutputSchema,
  DescribeEndpointConfigInputSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeEndpointConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEndpointConfig',
  describeRoute({
    operationId: 'DescribeEndpointConfig',
    description:
      'Returns the description of an endpoint configuration created using the <code>CreateEndpointConfig</code> API.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEndpointConfigOutputSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeEndpointConfig'",
    }),
  ),
  validator('json', DescribeEndpointConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
