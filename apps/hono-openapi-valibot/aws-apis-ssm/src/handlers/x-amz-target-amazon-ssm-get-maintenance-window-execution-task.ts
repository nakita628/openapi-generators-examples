import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
  GetMaintenanceWindowExecutionTaskRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
  describeRoute({
    operationId: 'GetMaintenanceWindowExecutionTask',
    description:
      'Retrieves the details about a specific task run as part of a maintenance window execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetMaintenanceWindowExecutionTaskResultSchema) },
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
      'x-amz-target': v.literal('AmazonSSM.GetMaintenanceWindowExecutionTask'),
    }),
  ),
  validator('json', GetMaintenanceWindowExecutionTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
