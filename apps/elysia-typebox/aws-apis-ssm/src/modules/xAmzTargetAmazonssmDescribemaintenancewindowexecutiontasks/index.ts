import { Elysia } from 'elysia'
import {
  AlarmSchema,
  AlarmConfigurationSchema,
  AlarmListSchema,
  AlarmNameSchema,
  AlarmStateInformationSchema,
  AlarmStateInformationListSchema,
  BooleanSchema,
  DateTimeSchema,
  DescribeMaintenanceWindowExecutionTasksRequestSchema,
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  DoesNotExistExceptionSchema,
  ExternalAlarmStateSchema,
  InternalServerErrorSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionStatusSchema,
  MaintenanceWindowExecutionStatusDetailsSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowExecutionTaskIdentitySchema,
  MaintenanceWindowExecutionTaskIdentityListSchema,
  MaintenanceWindowFilterSchema,
  MaintenanceWindowFilterKeySchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowFilterValueSchema,
  MaintenanceWindowFilterValuesSchema,
  MaintenanceWindowMaxResultsSchema,
  MaintenanceWindowTaskArnSchema,
  MaintenanceWindowTaskTypeSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribemaintenancewindowexecutiontasksModel } from './model'

export const xAmzTargetAmazonssmDescribemaintenancewindowexecutiontasks = new Elysia()
  .model({
    Alarm: AlarmSchema,
    AlarmConfiguration: AlarmConfigurationSchema,
    AlarmList: AlarmListSchema,
    AlarmName: AlarmNameSchema,
    AlarmStateInformation: AlarmStateInformationSchema,
    AlarmStateInformationList: AlarmStateInformationListSchema,
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    DescribeMaintenanceWindowExecutionTasksRequest:
      DescribeMaintenanceWindowExecutionTasksRequestSchema,
    DescribeMaintenanceWindowExecutionTasksResult:
      DescribeMaintenanceWindowExecutionTasksResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    ExternalAlarmState: ExternalAlarmStateSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowExecutionId: MaintenanceWindowExecutionIdSchema,
    MaintenanceWindowExecutionStatus: MaintenanceWindowExecutionStatusSchema,
    MaintenanceWindowExecutionStatusDetails: MaintenanceWindowExecutionStatusDetailsSchema,
    MaintenanceWindowExecutionTaskId: MaintenanceWindowExecutionTaskIdSchema,
    MaintenanceWindowExecutionTaskIdentity: MaintenanceWindowExecutionTaskIdentitySchema,
    MaintenanceWindowExecutionTaskIdentityList: MaintenanceWindowExecutionTaskIdentityListSchema,
    MaintenanceWindowFilter: MaintenanceWindowFilterSchema,
    MaintenanceWindowFilterKey: MaintenanceWindowFilterKeySchema,
    MaintenanceWindowFilterList: MaintenanceWindowFilterListSchema,
    MaintenanceWindowFilterValue: MaintenanceWindowFilterValueSchema,
    MaintenanceWindowFilterValues: MaintenanceWindowFilterValuesSchema,
    MaintenanceWindowMaxResults: MaintenanceWindowMaxResultsSchema,
    MaintenanceWindowTaskArn: MaintenanceWindowTaskArnSchema,
    MaintenanceWindowTaskType: MaintenanceWindowTaskTypeSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribemaintenancewindowexecutiontasksModel.DescribeMaintenanceWindowExecutionTasksQuery,
      headers:
        XAmzTargetAmazonssmDescribemaintenancewindowexecutiontasksModel.DescribeMaintenanceWindowExecutionTasksHeaders,
      body: 'DescribeMaintenanceWindowExecutionTasksRequest',
      response: {
        200: 'DescribeMaintenanceWindowExecutionTasksResult',
        480: 'DoesNotExistException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description: 'For a given maintenance window execution, lists the tasks that were run.',
        operationId: 'DescribeMaintenanceWindowExecutionTasks',
      },
    },
  )
