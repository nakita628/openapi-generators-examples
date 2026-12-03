import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
  InternalServerErrorSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionStatusSchema,
  MaintenanceWindowExecutionStatusDetailsSchema,
  MaintenanceWindowExecutionTaskExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowExecutionTaskInvocationIdSchema,
  MaintenanceWindowExecutionTaskInvocationParametersSchema,
  MaintenanceWindowTaskTargetIdSchema,
  MaintenanceWindowTaskTypeSchema,
  OwnerInformationSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetmaintenancewindowexecutiontaskinvocationModel } from './model'

export const xAmzTargetAmazonssmGetmaintenancewindowexecutiontaskinvocation = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    GetMaintenanceWindowExecutionTaskInvocationRequest:
      GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
    GetMaintenanceWindowExecutionTaskInvocationResult:
      GetMaintenanceWindowExecutionTaskInvocationResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowExecutionId: MaintenanceWindowExecutionIdSchema,
    MaintenanceWindowExecutionStatus: MaintenanceWindowExecutionStatusSchema,
    MaintenanceWindowExecutionStatusDetails: MaintenanceWindowExecutionStatusDetailsSchema,
    MaintenanceWindowExecutionTaskExecutionId: MaintenanceWindowExecutionTaskExecutionIdSchema,
    MaintenanceWindowExecutionTaskId: MaintenanceWindowExecutionTaskIdSchema,
    MaintenanceWindowExecutionTaskInvocationId: MaintenanceWindowExecutionTaskInvocationIdSchema,
    MaintenanceWindowExecutionTaskInvocationParameters:
      MaintenanceWindowExecutionTaskInvocationParametersSchema,
    MaintenanceWindowTaskTargetId: MaintenanceWindowTaskTargetIdSchema,
    MaintenanceWindowTaskType: MaintenanceWindowTaskTypeSchema,
    OwnerInformation: OwnerInformationSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonssmGetmaintenancewindowexecutiontaskinvocationModel.GetMaintenanceWindowExecutionTaskInvocationHeaders,
      body: 'GetMaintenanceWindowExecutionTaskInvocationRequest',
      response: {
        200: 'GetMaintenanceWindowExecutionTaskInvocationResult',
        480: 'DoesNotExistException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description: 'Retrieves information about a specific task running on a specific target.',
        operationId: 'GetMaintenanceWindowExecutionTaskInvocation',
      },
    },
  )
