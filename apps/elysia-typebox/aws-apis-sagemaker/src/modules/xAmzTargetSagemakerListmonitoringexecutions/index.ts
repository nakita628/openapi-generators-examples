import { Elysia } from 'elysia'
import {
  EndpointNameSchema,
  ExecutionStatusSchema,
  FailureReasonSchema,
  ListMonitoringExecutionsRequestSchema,
  ListMonitoringExecutionsResponseSchema,
  MaxResultsSchema,
  MonitoringExecutionSortKeySchema,
  MonitoringExecutionSummarySchema,
  MonitoringExecutionSummaryListSchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringScheduleNameSchema,
  MonitoringTypeSchema,
  NextTokenSchema,
  ProcessingJobArnSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmonitoringexecutionsModel } from './model'

export const xAmzTargetSagemakerListmonitoringexecutions = new Elysia()
  .model({
    EndpointName: EndpointNameSchema,
    ExecutionStatus: ExecutionStatusSchema,
    FailureReason: FailureReasonSchema,
    ListMonitoringExecutionsRequest: ListMonitoringExecutionsRequestSchema,
    ListMonitoringExecutionsResponse: ListMonitoringExecutionsResponseSchema,
    MaxResults: MaxResultsSchema,
    MonitoringExecutionSortKey: MonitoringExecutionSortKeySchema,
    MonitoringExecutionSummary: MonitoringExecutionSummarySchema,
    MonitoringExecutionSummaryList: MonitoringExecutionSummaryListSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    MonitoringType: MonitoringTypeSchema,
    NextToken: NextTokenSchema,
    ProcessingJobArn: ProcessingJobArnSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListMonitoringExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmonitoringexecutionsModel.ListMonitoringExecutionsQuery,
    headers: XAmzTargetSagemakerListmonitoringexecutionsModel.ListMonitoringExecutionsHeaders,
    body: 'ListMonitoringExecutionsRequest',
    response: { 200: 'ListMonitoringExecutionsResponse' },
    detail: {
      tags: [],
      description: 'Returns list of all monitoring job executions.',
      operationId: 'ListMonitoringExecutions',
    },
  })
