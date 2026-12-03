import { Elysia } from 'elysia'
import {
  CancelMaintenanceWindowExecutionRequestSchema,
  CancelMaintenanceWindowExecutionResultSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowExecutionIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmCancelmaintenancewindowexecutionModel } from './model'

export const xAmzTargetAmazonssmCancelmaintenancewindowexecution = new Elysia()
  .model({
    CancelMaintenanceWindowExecutionRequest: CancelMaintenanceWindowExecutionRequestSchema,
    CancelMaintenanceWindowExecutionResult: CancelMaintenanceWindowExecutionResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowExecutionId: MaintenanceWindowExecutionIdSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmCancelmaintenancewindowexecutionModel.CancelMaintenanceWindowExecutionHeaders,
    body: 'CancelMaintenanceWindowExecutionRequest',
    response: {
      200: 'CancelMaintenanceWindowExecutionResult',
      480: 'InternalServerError',
      481: 'DoesNotExistException',
    },
    detail: {
      tags: [],
      description:
        "Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion.",
      operationId: 'CancelMaintenanceWindowExecution',
    },
  })
