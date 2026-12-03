import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  StartReplicationTaskResponseSchema,
  StartReplicationTaskMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101StartReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
  describeRoute({
    operationId: 'StartReplicationTask',
    description:
      '<p>Starts the replication task.</p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks </a> in the <i>Database Migration Service User Guide.</i> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartReplicationTaskResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '482': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('AmazonDMSv20160101.StartReplicationTask'),
    }),
  ),
  validator('json', StartReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
