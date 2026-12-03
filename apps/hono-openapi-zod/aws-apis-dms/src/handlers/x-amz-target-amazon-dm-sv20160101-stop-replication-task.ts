import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.StopReplicationTask'),
    }),
  ),
  validator('json', StopReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
