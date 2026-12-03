import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  IdempotentParameterMismatchSchema,
  ResourceLimitExceededExceptionSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
  RegisterTargetWithMaintenanceWindowRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmRegisterTargetWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
  describeRoute({
    operationId: 'RegisterTargetWithMaintenanceWindow',
    description: 'Registers a target with a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RegisterTargetWithMaintenanceWindowResultSchema) },
        },
      },
      '480': {
        description: 'IdempotentParameterMismatch',
        content: { 'application/json': { schema: resolver(IdempotentParameterMismatchSchema) } },
      },
      '481': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.RegisterTargetWithMaintenanceWindow'),
    }),
  ),
  validator('json', RegisterTargetWithMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
