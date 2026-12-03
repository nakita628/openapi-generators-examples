import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(DescribeTableReplicaAutoScalingOutputSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'DynamoDB_20120810.DescribeTableReplicaAutoScaling'",
    }),
  ),
  validator('json', DescribeTableReplicaAutoScalingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
