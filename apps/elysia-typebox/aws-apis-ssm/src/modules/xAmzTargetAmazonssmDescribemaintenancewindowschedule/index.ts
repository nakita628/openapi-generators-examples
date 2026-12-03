import { Elysia } from 'elysia'
import {
  DescribeMaintenanceWindowScheduleRequestSchema,
  DescribeMaintenanceWindowScheduleResultSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowResourceTypeSchema,
  MaintenanceWindowSearchMaxResultsSchema,
  MaintenanceWindowStringDateTimeSchema,
  NextTokenSchema,
  PatchOrchestratorFilterSchema,
  PatchOrchestratorFilterKeySchema,
  PatchOrchestratorFilterListSchema,
  PatchOrchestratorFilterValueSchema,
  PatchOrchestratorFilterValuesSchema,
  ScheduledWindowExecutionSchema,
  ScheduledWindowExecutionListSchema,
  TargetSchema,
  TargetKeySchema,
  TargetValueSchema,
  TargetValuesSchema,
  TargetsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribemaintenancewindowscheduleModel } from './model'

export const xAmzTargetAmazonssmDescribemaintenancewindowschedule = new Elysia()
  .model({
    DescribeMaintenanceWindowScheduleRequest: DescribeMaintenanceWindowScheduleRequestSchema,
    DescribeMaintenanceWindowScheduleResult: DescribeMaintenanceWindowScheduleResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowResourceType: MaintenanceWindowResourceTypeSchema,
    MaintenanceWindowSearchMaxResults: MaintenanceWindowSearchMaxResultsSchema,
    MaintenanceWindowStringDateTime: MaintenanceWindowStringDateTimeSchema,
    NextToken: NextTokenSchema,
    PatchOrchestratorFilter: PatchOrchestratorFilterSchema,
    PatchOrchestratorFilterKey: PatchOrchestratorFilterKeySchema,
    PatchOrchestratorFilterList: PatchOrchestratorFilterListSchema,
    PatchOrchestratorFilterValue: PatchOrchestratorFilterValueSchema,
    PatchOrchestratorFilterValues: PatchOrchestratorFilterValuesSchema,
    ScheduledWindowExecution: ScheduledWindowExecutionSchema,
    ScheduledWindowExecutionList: ScheduledWindowExecutionListSchema,
    Target: TargetSchema,
    TargetKey: TargetKeySchema,
    TargetValue: TargetValueSchema,
    TargetValues: TargetValuesSchema,
    Targets: TargetsSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribemaintenancewindowscheduleModel.DescribeMaintenanceWindowScheduleQuery,
      headers:
        XAmzTargetAmazonssmDescribemaintenancewindowscheduleModel.DescribeMaintenanceWindowScheduleHeaders,
      body: 'DescribeMaintenanceWindowScheduleRequest',
      response: {
        200: 'DescribeMaintenanceWindowScheduleResult',
        480: 'InternalServerError',
        481: 'DoesNotExistException',
      },
      detail: {
        tags: [],
        description: 'Retrieves information about upcoming executions of a maintenance window.',
        operationId: 'DescribeMaintenanceWindowSchedule',
      },
    },
  )
