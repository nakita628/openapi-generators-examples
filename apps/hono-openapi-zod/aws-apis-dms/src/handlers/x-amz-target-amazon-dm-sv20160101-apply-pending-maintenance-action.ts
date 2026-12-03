import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.ApplyPendingMaintenanceAction'),
    }),
  ),
  validator('json', ApplyPendingMaintenanceActionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
