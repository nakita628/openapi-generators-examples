import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceQuotaExceededFaultSchema,
  MoveReplicationTaskResponseSchema,
  MoveReplicationTaskMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101MoveReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
  describeRoute({
    operationId: 'MoveReplicationTask',
    description:
      'Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(MoveReplicationTaskResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '483': {
        description: 'KMSKeyNotAccessibleFault',
        content: { 'application/json': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
      },
      '484': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.MoveReplicationTask'),
    }),
  ),
  validator('json', MoveReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
