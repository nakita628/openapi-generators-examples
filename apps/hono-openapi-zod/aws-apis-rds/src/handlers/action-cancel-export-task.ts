import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ExportTaskSchema,
  ExportTaskNotFoundFaultSchema,
  InvalidExportTaskStateFaultSchema,
} from '../components'

export const actionCancelExportTaskHandler = new Hono()
  .get(
    '/#Action=CancelExportTask',
    describeRoute({
      operationId: 'GET_CancelExportTask',
      description:
        "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ExportTaskSchema) } },
        },
        '480': {
          description: 'ExportTaskNotFoundFault',
          content: { 'text/xml': { schema: resolver(ExportTaskNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidExportTaskStateFault',
          content: { 'text/xml': { schema: resolver(InvalidExportTaskStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ExportTaskIdentifier: z.string(),
        Action: z.literal('CancelExportTask'),
        Version: z.literal('2014-10-31'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CancelExportTask',
    describeRoute({
      operationId: 'POST_CancelExportTask',
      description:
        "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ExportTaskSchema) } },
        },
        '480': {
          description: 'ExportTaskNotFoundFault',
          content: { 'text/xml': { schema: resolver(ExportTaskNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidExportTaskStateFault',
          content: { 'text/xml': { schema: resolver(InvalidExportTaskStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CancelExportTask'), Version: z.literal('2014-10-31') }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
