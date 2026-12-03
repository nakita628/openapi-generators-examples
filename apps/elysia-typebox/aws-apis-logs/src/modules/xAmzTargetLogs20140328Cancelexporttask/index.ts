import { Elysia, t } from 'elysia'
import {
  CancelExportTaskRequestSchema,
  ExportTaskIdSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328CancelexporttaskModel } from './model'

export const xAmzTargetLogs20140328Cancelexporttask = new Elysia()
  .model({
    CancelExportTaskRequest: CancelExportTaskRequestSchema,
    ExportTaskId: ExportTaskIdSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.CancelExportTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328CancelexporttaskModel.CancelExportTaskHeaders,
    body: 'CancelExportTaskRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'InvalidOperationException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels the specified export task.</p> <p>The task must be in the <code>PENDING</code> or <code>RUNNING</code> state.</p>',
      operationId: 'CancelExportTask',
    },
  })
