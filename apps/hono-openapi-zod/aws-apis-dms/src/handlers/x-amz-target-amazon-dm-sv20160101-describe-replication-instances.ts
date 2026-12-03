import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationInstances'),
    }),
  ),
  validator('json', DescribeReplicationInstancesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
