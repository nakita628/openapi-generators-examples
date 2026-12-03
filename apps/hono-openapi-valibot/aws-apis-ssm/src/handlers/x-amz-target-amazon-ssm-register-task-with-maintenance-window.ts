import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  IdempotentParameterMismatchSchema,
  ResourceLimitExceededExceptionSchema,
  RegisterTaskWithMaintenanceWindowResultSchema,
  RegisterTaskWithMaintenanceWindowRequestSchema,
  FeatureNotAvailableExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmRegisterTaskWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
  describeRoute({
    operationId: 'RegisterTaskWithMaintenanceWindow',
    description: 'Adds a new task to a maintenance window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RegisterTaskWithMaintenanceWindowResultSchema) },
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
        description: 'FeatureNotAvailableException',
        content: { 'application/json': { schema: resolver(FeatureNotAvailableExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': v.literal('AmazonSSM.RegisterTaskWithMaintenanceWindow'),
    }),
  ),
  validator('json', RegisterTaskWithMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
