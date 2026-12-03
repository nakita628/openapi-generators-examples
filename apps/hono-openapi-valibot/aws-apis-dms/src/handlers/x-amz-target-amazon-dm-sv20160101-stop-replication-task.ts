import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  StopReplicationTaskResponseSchema,
  StopReplicationTaskMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101StopReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
  describeRoute({
    operationId: 'StopReplicationTask',
    description: 'Stops the replication task.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopReplicationTaskResponseSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.StopReplicationTask'),
    }),
  ),
  validator('json', StopReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
