import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DescribeMaintenanceWindowExecutionsRequestSchema,
  DescribeMaintenanceWindowExecutionsResultSchema,
  InternalServerErrorSchema,
  MaintenanceWindowExecutionSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionListSchema,
  MaintenanceWindowExecutionStatusSchema,
  MaintenanceWindowExecutionStatusDetailsSchema,
  MaintenanceWindowFilterSchema,
  MaintenanceWindowFilterKeySchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowFilterValueSchema,
  MaintenanceWindowFilterValuesSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowMaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel } from './model'

export const xAmzTargetAmazonssmDescribemaintenancewindowexecutions = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DescribeMaintenanceWindowExecutionsRequest: DescribeMaintenanceWindowExecutionsRequestSchema,
    DescribeMaintenanceWindowExecutionsResult: DescribeMaintenanceWindowExecutionsResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowExecution: MaintenanceWindowExecutionSchema,
    MaintenanceWindowExecutionId: MaintenanceWindowExecutionIdSchema,
    MaintenanceWindowExecutionList: MaintenanceWindowExecutionListSchema,
    MaintenanceWindowExecutionStatus: MaintenanceWindowExecutionStatusSchema,
    MaintenanceWindowExecutionStatusDetails: MaintenanceWindowExecutionStatusDetailsSchema,
    MaintenanceWindowFilter: MaintenanceWindowFilterSchema,
    MaintenanceWindowFilterKey: MaintenanceWindowFilterKeySchema,
    MaintenanceWindowFilterList: MaintenanceWindowFilterListSchema,
    MaintenanceWindowFilterValue: MaintenanceWindowFilterValueSchema,
    MaintenanceWindowFilterValues: MaintenanceWindowFilterValuesSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowMaxResults: MaintenanceWindowMaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel.DescribeMaintenanceWindowExecutionsQuery,
      headers:
        XAmzTargetAmazonssmDescribemaintenancewindowexecutionsModel.DescribeMaintenanceWindowExecutionsHeaders,
      body: 'DescribeMaintenanceWindowExecutionsRequest',
      response: { 200: 'DescribeMaintenanceWindowExecutionsResult', 480: 'InternalServerError' },
      detail: {
        tags: [],
        description:
          'Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window.',
        operationId: 'DescribeMaintenanceWindowExecutions',
      },
    },
  )
