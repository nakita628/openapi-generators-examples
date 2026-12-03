import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  DescribeConnectionsResponseSchema,
  DescribeConnectionsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
  describeRoute({
    operationId: 'DescribeConnections',
    description:
      'Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeConnectionsResponseSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeConnections'),
    }),
  ),
  validator('json', DescribeConnectionsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
