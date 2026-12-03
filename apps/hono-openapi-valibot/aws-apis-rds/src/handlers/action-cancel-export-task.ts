import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ExportTaskIdentifier: v.string(),
        Action: v.literal('CancelExportTask'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('CancelExportTask'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
