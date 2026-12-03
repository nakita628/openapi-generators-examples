import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterTargetFromMaintenanceWindow'",
    }),
  ),
  validator('json', DeregisterTargetFromMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
