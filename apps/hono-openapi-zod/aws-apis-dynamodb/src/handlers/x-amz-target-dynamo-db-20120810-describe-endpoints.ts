import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DescribeEndpointsResponseSchema, DescribeEndpointsRequestSchema } from '../components'

export const xAmzTargetDynamoDb20120810DescribeEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
  describeRoute({
    operationId: 'DescribeEndpoints',
    description:
      'Returns the regional endpoint information. For more information on policy permissions, please see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html#inter-network-traffic-DescribeEndpoints">Internetwork traffic privacy</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEndpointsResponseSchema) } },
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
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeEndpoints'),
    }),
  ),
  validator('json', DescribeEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
