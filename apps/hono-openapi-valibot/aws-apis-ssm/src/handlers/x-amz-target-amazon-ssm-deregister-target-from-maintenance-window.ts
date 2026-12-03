import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DeregisterTargetFromMaintenanceWindow'),
    }),
  ),
  validator('json', DeregisterTargetFromMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
