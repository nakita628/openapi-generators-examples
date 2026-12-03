import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'x-amz-target': "'AmazonDMSv20160101.DescribeOrderableReplicationInstances'",
      }),
    ),
    validator('json', DescribeOrderableReplicationInstancesMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
