import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AmazonDMSv20160101.DescribePendingMaintenanceActions'",
    }),
  ),
  validator('json', DescribePendingMaintenanceActionsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
