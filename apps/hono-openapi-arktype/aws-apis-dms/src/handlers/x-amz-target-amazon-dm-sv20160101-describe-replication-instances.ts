import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  DescribeReplicationInstancesResponseSchema,
  DescribeReplicationInstancesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationInstancesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
  describeRoute({
    operationId: 'DescribeReplicationInstances',
    description:
      'Returns information about replication instances for your account in the current region.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeReplicationInstancesResponseSchema) },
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationInstances'",
    }),
  ),
  validator('json', DescribeReplicationInstancesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
