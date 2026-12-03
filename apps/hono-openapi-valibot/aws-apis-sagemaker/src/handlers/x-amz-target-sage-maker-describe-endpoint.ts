import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeEndpoint'),
    }),
  ),
  validator('json', DescribeEndpointInputSchema),
  (c) => { throw new Error('Not implemented') },
)
