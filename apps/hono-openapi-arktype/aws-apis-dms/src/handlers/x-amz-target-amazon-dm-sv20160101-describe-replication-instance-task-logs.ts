import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DescribeReplicationInstanceTaskLogsResponseSchema,
  DescribeReplicationInstanceTaskLogsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationInstanceTaskLogsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    describeRoute({
      operationId: 'DescribeReplicationInstanceTaskLogs',
      description: 'Returns information about the task logs for the specified task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeReplicationInstanceTaskLogsResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundFault',
          content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidResourceStateFault',
          content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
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
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'",
      }),
    ),
    validator('json', DescribeReplicationInstanceTaskLogsMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
