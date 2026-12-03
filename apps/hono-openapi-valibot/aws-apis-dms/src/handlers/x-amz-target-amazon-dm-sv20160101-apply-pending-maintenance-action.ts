import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  ApplyPendingMaintenanceActionResponseSchema,
  ApplyPendingMaintenanceActionMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ApplyPendingMaintenanceActionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
  describeRoute({
    operationId: 'ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to a replication instance).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ApplyPendingMaintenanceActionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.ApplyPendingMaintenanceAction'),
    }),
  ),
  validator('json', ApplyPendingMaintenanceActionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
