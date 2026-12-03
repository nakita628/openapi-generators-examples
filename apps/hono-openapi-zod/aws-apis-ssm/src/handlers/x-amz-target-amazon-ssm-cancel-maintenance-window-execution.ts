import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.CancelMaintenanceWindowExecution'),
    }),
  ),
  validator('json', CancelMaintenanceWindowExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
