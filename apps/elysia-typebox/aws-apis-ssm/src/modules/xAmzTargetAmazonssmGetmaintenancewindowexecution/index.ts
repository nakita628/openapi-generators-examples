import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionRequestSchema,
  GetMaintenanceWindowExecutionResultSchema,
  InternalServerErrorSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionStatusSchema,
  MaintenanceWindowExecutionStatusDetailsSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowExecutionTaskIdListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetmaintenancewindowexecutionModel } from './model'

export const xAmzTargetAmazonssmGetmaintenancewindowexecution = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    GetMaintenanceWindowExecutionRequest: GetMaintenanceWindowExecutionRequestSchema,
    GetMaintenanceWindowExecutionResult: GetMaintenanceWindowExecutionResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowExecutionId: MaintenanceWindowExecutionIdSchema,
    MaintenanceWindowExecutionStatus: MaintenanceWindowExecutionStatusSchema,
    MaintenanceWindowExecutionStatusDetails: MaintenanceWindowExecutionStatusDetailsSchema,
    MaintenanceWindowExecutionTaskId: MaintenanceWindowExecutionTaskIdSchema,
    MaintenanceWindowExecutionTaskIdList: MaintenanceWindowExecutionTaskIdListSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmGetmaintenancewindowexecutionModel.GetMaintenanceWindowExecutionHeaders,
    body: 'GetMaintenanceWindowExecutionRequest',
    response: {
      200: 'GetMaintenanceWindowExecutionResult',
      480: 'DoesNotExistException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Retrieves details about a specific a maintenance window execution.',
      operationId: 'GetMaintenanceWindowExecution',
    },
  })
