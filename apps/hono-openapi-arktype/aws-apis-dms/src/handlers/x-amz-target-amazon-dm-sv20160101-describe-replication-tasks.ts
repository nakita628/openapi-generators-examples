import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  DescribeReplicationTasksResponseSchema,
  DescribeReplicationTasksMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
  describeRoute({
    operationId: 'DescribeReplicationTasks',
    description:
      'Returns information about replication tasks for your account in the current region.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeReplicationTasksResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxRecords?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationTasks'",
    }),
  ),
  validator('json', DescribeReplicationTasksMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
