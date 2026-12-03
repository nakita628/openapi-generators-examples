import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  DescribeTableReplicaAutoScalingOutputSchema,
  DescribeTableReplicaAutoScalingInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeTableReplicaAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
  describeRoute({
    operationId: 'DescribeTableReplicaAutoScaling',
    description:
      '<p>Describes auto scaling settings across replicas of the global table at once.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeTableReplicaAutoScalingOutputSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeTableReplicaAutoScaling'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeTableReplicaAutoScalingInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
