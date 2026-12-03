import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  DescribeReplicationSubnetGroupsResponseSchema,
  DescribeReplicationSubnetGroupsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
  describeRoute({
    operationId: 'DescribeReplicationSubnetGroups',
    description: 'Returns information about the replication subnet groups.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeReplicationSubnetGroupsResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationSubnetGroups'),
    }),
  ),
  validator('json', DescribeReplicationSubnetGroupsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
