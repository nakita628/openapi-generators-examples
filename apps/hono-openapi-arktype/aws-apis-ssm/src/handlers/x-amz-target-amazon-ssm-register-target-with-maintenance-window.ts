import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.RegisterTargetWithMaintenanceWindow'",
    }),
  ),
  validator('json', RegisterTargetWithMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
