import { Elysia } from 'elysia'
import {
  EndpointNameSchema,
  ListMonitoringSchedulesRequestSchema,
  ListMonitoringSchedulesResponseSchema,
  MaxResultsSchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringScheduleArnSchema,
  MonitoringScheduleNameSchema,
  MonitoringScheduleSortKeySchema,
  MonitoringScheduleSummarySchema,
  MonitoringScheduleSummaryListSchema,
  MonitoringTypeSchema,
  NameContainsSchema,
  NextTokenSchema,
  ScheduleStatusSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmonitoringschedulesModel } from './model'

export const xAmzTargetSagemakerListmonitoringschedules = new Elysia()
  .model({
    EndpointName: EndpointNameSchema,
    ListMonitoringSchedulesRequest: ListMonitoringSchedulesRequestSchema,
    ListMonitoringSchedulesResponse: ListMonitoringSchedulesResponseSchema,
    MaxResults: MaxResultsSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    MonitoringScheduleArn: MonitoringScheduleArnSchema,
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    MonitoringScheduleSortKey: MonitoringScheduleSortKeySchema,
    MonitoringScheduleSummary: MonitoringScheduleSummarySchema,
    MonitoringScheduleSummaryList: MonitoringScheduleSummaryListSchema,
    MonitoringType: MonitoringTypeSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    ScheduleStatus: ScheduleStatusSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListMonitoringSchedules', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmonitoringschedulesModel.ListMonitoringSchedulesQuery,
    headers: XAmzTargetSagemakerListmonitoringschedulesModel.ListMonitoringSchedulesHeaders,
    body: 'ListMonitoringSchedulesRequest',
    response: { 200: 'ListMonitoringSchedulesResponse' },
    detail: {
      tags: [],
      description: 'Returns list of all monitoring schedules.',
      operationId: 'ListMonitoringSchedules',
    },
  })
