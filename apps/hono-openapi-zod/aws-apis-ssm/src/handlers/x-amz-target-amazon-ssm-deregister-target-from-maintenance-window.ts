import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  TargetInUseExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeregisterTargetFromMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
  describeRoute({
    operationId: 'DeregisterTargetFromMaintenanceWindow',
    description: 'Removes a target from a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DeregisterTargetFromMaintenanceWindowResultSchema),
          },
        },
      },
      '480': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'TargetInUseException',
        content: { 'application/json': { schema: resolver(TargetInUseExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DeregisterTargetFromMaintenanceWindow'),
    }),
  ),
  validator('json', DeregisterTargetFromMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
