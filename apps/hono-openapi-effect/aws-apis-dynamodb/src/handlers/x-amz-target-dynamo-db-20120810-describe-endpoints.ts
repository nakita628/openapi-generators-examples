import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEndpointsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeEndpoints'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEndpointsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
