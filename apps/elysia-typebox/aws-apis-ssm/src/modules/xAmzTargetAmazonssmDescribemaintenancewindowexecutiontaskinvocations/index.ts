import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema,
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionStatusSchema,
  MaintenanceWindowExecutionStatusDetailsSchema,
  MaintenanceWindowExecutionTaskExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowExecutionTaskInvocationIdSchema,
  MaintenanceWindowExecutionTaskInvocationIdentitySchema,
  MaintenanceWindowExecutionTaskInvocationIdentityListSchema,
  MaintenanceWindowExecutionTaskInvocationParametersSchema,
  MaintenanceWindowFilterSchema,
  MaintenanceWindowFilterKeySchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowFilterValueSchema,
  MaintenanceWindowFilterValuesSchema,
  MaintenanceWindowMaxResultsSchema,
  MaintenanceWindowTaskTargetIdSchema,
  MaintenanceWindowTaskTypeSchema,
  NextTokenSchema,
  OwnerInformationSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribemaintenancewindowexecutiontaskinvocationsModel } from './model'

export const xAmzTargetAmazonssmDescribemaintenancewindowexecutiontaskinvocations = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DescribeMaintenanceWindowExecutionTaskInvocationsRequest:
      DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema,
    DescribeMaintenanceWindowExecutionTaskInvocationsResult:
      DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowExecutionId: MaintenanceWindowExecutionIdSchema,
    MaintenanceWindowExecutionStatus: MaintenanceWindowExecutionStatusSchema,
    MaintenanceWindowExecutionStatusDetails: MaintenanceWindowExecutionStatusDetailsSchema,
    MaintenanceWindowExecutionTaskExecutionId: MaintenanceWindowExecutionTaskExecutionIdSchema,
    MaintenanceWindowExecutionTaskId: MaintenanceWindowExecutionTaskIdSchema,
    MaintenanceWindowExecutionTaskInvocationId: MaintenanceWindowExecutionTaskInvocationIdSchema,
    MaintenanceWindowExecutionTaskInvocationIdentity:
      MaintenanceWindowExecutionTaskInvocationIdentitySchema,
    MaintenanceWindowExecutionTaskInvocationIdentityList:
      MaintenanceWindowExecutionTaskInvocationIdentityListSchema,
    MaintenanceWindowExecutionTaskInvocationParameters:
      MaintenanceWindowExecutionTaskInvocationParametersSchema,
    MaintenanceWindowFilter: MaintenanceWindowFilterSchema,
    MaintenanceWindowFilterKey: MaintenanceWindowFilterKeySchema,
    MaintenanceWindowFilterList: MaintenanceWindowFilterListSchema,
    MaintenanceWindowFilterValue: MaintenanceWindowFilterValueSchema,
    MaintenanceWindowFilterValues: MaintenanceWindowFilterValuesSchema,
    MaintenanceWindowMaxResults: MaintenanceWindowMaxResultsSchema,
    MaintenanceWindowTaskTargetId: MaintenanceWindowTaskTargetIdSchema,
    MaintenanceWindowTaskType: MaintenanceWindowTaskTypeSchema,
    NextToken: NextTokenSchema,
    OwnerInformation: OwnerInformationSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribemaintenancewindowexecutiontaskinvocationsModel.DescribeMaintenanceWindowExecutionTaskInvocationsQuery,
      headers:
        XAmzTargetAmazonssmDescribemaintenancewindowexecutiontaskinvocationsModel.DescribeMaintenanceWindowExecutionTaskInvocationsHeaders,
      body: 'DescribeMaintenanceWindowExecutionTaskInvocationsRequest',
      response: {
        200: 'DescribeMaintenanceWindowExecutionTaskInvocationsResult',
        480: 'DoesNotExistException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution.',
        operationId: 'DescribeMaintenanceWindowExecutionTaskInvocations',
      },
    },
  )
