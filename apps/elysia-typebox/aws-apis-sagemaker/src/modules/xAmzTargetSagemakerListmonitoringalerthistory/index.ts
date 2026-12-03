import { Elysia } from 'elysia'
import {
  ListMonitoringAlertHistoryRequestSchema,
  ListMonitoringAlertHistoryResponseSchema,
  MaxResultsSchema,
  MonitoringAlertHistoryListSchema,
  MonitoringAlertHistorySortKeySchema,
  MonitoringAlertHistorySummarySchema,
  MonitoringAlertNameSchema,
  MonitoringAlertStatusSchema,
  MonitoringScheduleNameSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmonitoringalerthistoryModel } from './model'

export const xAmzTargetSagemakerListmonitoringalerthistory = new Elysia()
  .model({
    ListMonitoringAlertHistoryRequest: ListMonitoringAlertHistoryRequestSchema,
    ListMonitoringAlertHistoryResponse: ListMonitoringAlertHistoryResponseSchema,
    MaxResults: MaxResultsSchema,
    MonitoringAlertHistoryList: MonitoringAlertHistoryListSchema,
    MonitoringAlertHistorySortKey: MonitoringAlertHistorySortKeySchema,
    MonitoringAlertHistorySummary: MonitoringAlertHistorySummarySchema,
    MonitoringAlertName: MonitoringAlertNameSchema,
    MonitoringAlertStatus: MonitoringAlertStatusSchema,
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmonitoringalerthistoryModel.ListMonitoringAlertHistoryQuery,
    headers: XAmzTargetSagemakerListmonitoringalerthistoryModel.ListMonitoringAlertHistoryHeaders,
    body: 'ListMonitoringAlertHistoryRequest',
    response: { 200: 'ListMonitoringAlertHistoryResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Gets a list of past alerts in a model monitoring schedule.',
      operationId: 'ListMonitoringAlertHistory',
    },
  })
