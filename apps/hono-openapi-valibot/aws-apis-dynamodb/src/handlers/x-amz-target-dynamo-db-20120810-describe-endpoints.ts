import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.DescribeEndpoints'),
    }),
  ),
  validator('json', DescribeEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
