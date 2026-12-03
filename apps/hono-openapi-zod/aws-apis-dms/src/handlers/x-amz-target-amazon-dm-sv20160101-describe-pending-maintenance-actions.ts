import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  DescribePendingMaintenanceActionsResponseSchema,
  DescribePendingMaintenanceActionsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribePendingMaintenanceActionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
  describeRoute({
    operationId: 'DescribePendingMaintenanceActions',
    description: 'For internal use only',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribePendingMaintenanceActionsResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribePendingMaintenanceActions'),
    }),
  ),
  validator('json', DescribePendingMaintenanceActionsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
