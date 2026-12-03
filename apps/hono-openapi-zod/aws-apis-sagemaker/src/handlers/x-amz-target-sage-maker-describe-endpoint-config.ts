import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeEndpointConfig'),
    }),
  ),
  validator('json', DescribeEndpointConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
