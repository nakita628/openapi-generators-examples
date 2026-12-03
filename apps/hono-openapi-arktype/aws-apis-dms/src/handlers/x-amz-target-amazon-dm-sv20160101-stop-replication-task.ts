import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.StopReplicationTask'",
    }),
  ),
  validator('json', StopReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
