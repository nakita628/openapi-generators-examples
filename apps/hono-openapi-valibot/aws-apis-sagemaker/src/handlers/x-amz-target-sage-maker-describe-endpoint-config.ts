import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeEndpointConfig'),
    }),
  ),
  validator('json', DescribeEndpointConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
