import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ExportTaskIdentifier: 'string',
        Action: "'CancelExportTask'",
        Version: "'2014-10-31'",
      }),
    ),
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
    validator('query', type({ Action: "'CancelExportTask'", Version: "'2014-10-31'" })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
