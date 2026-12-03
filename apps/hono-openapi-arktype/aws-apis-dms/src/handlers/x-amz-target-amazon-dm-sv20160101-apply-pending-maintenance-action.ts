import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ApplyPendingMaintenanceAction'",
    }),
  ),
  validator('json', ApplyPendingMaintenanceActionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
