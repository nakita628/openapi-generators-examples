import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  CancelMaintenanceWindowExecutionResultSchema,
  CancelMaintenanceWindowExecutionRequestSchema,
  DoesNotExistExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmCancelMaintenanceWindowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
  describeRoute({
    operationId: 'CancelMaintenanceWindowExecution',
    description:
      "Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CancelMaintenanceWindowExecutionResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.CancelMaintenanceWindowExecution'),
    }),
  ),
  validator('json', CancelMaintenanceWindowExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
