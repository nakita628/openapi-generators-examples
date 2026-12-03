import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  CreateReplicationTaskResponseSchema,
  CreateReplicationTaskMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
  describeRoute({
    operationId: 'CreateReplicationTask',
    description: 'Creates a replication task using the specified parameters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateReplicationTaskResponseSchema) } },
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
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '484': {
        description: 'KMSKeyNotAccessibleFault',
        content: { 'application/json': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
      },
      '485': {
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
      'x-amz-target': v.literal('AmazonDMSv20160101.CreateReplicationTask'),
    }),
  ),
  validator('json', CreateReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
