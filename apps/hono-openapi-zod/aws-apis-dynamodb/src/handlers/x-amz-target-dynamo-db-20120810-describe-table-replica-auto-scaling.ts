import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeTableReplicaAutoScaling'),
    }),
  ),
  validator('json', DescribeTableReplicaAutoScalingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
