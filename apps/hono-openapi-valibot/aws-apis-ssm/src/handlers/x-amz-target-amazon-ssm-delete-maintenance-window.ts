import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DeleteMaintenanceWindowResultSchema,
  DeleteMaintenanceWindowRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
  describeRoute({
    operationId: 'DeleteMaintenanceWindow',
    description: 'Deletes a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteMaintenanceWindowResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DeleteMaintenanceWindow'),
    }),
  ),
  validator('json', DeleteMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
