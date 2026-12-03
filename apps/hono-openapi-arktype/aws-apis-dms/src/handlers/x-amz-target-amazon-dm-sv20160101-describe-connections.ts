import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeConnections'",
    }),
  ),
  validator('json', DescribeConnectionsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
