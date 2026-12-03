import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteMaintenanceWindow'",
    }),
  ),
  validator('json', DeleteMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
