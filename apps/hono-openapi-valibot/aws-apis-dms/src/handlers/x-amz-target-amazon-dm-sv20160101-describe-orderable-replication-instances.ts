import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DescribeOrderableReplicationInstancesResponseSchema,
  DescribeOrderableReplicationInstancesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeOrderableReplicationInstancesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    describeRoute({
      operationId: 'DescribeOrderableReplicationInstances',
      description:
        'Returns information about the replication instance types that can be created in the specified region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrderableReplicationInstancesResponseSchema),
            },
          },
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
        'x-amz-target': v.literal('AmazonDMSv20160101.DescribeOrderableReplicationInstances'),
      }),
    ),
    validator('json', DescribeOrderableReplicationInstancesMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
