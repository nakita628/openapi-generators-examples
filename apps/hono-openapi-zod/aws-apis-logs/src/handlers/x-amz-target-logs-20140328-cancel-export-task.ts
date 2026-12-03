import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  CancelExportTaskRequestSchema,
  InvalidOperationExceptionSchema,
} from '../components'

export const xAmzTargetLogs20140328CancelExportTaskHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CancelExportTask',
  describeRoute({
    operationId: 'CancelExportTask',
    description:
      '<p>Cancels the specified export task.</p> <p>The task must be in the <code>PENDING</code> or <code>RUNNING</code> state.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': z.literal('Logs_20140328.CancelExportTask'),
    }),
  ),
  validator('json', CancelExportTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
