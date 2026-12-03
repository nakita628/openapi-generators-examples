import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ListMonitoringAlertsRequestSchema,
  ListMonitoringAlertsResponseSchema,
  MaxResultsSchema,
  ModelDashboardIndicatorActionSchema,
  MonitoringAlertActionsSchema,
  MonitoringAlertNameSchema,
  MonitoringAlertStatusSchema,
  MonitoringAlertSummarySchema,
  MonitoringAlertSummaryListSchema,
  MonitoringDatapointsToAlertSchema,
  MonitoringEvaluationPeriodSchema,
  MonitoringScheduleNameSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmonitoringalertsModel } from './model'

export const xAmzTargetSagemakerListmonitoringalerts = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ListMonitoringAlertsRequest: ListMonitoringAlertsRequestSchema,
    ListMonitoringAlertsResponse: ListMonitoringAlertsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelDashboardIndicatorAction: ModelDashboardIndicatorActionSchema,
    MonitoringAlertActions: MonitoringAlertActionsSchema,
    MonitoringAlertName: MonitoringAlertNameSchema,
    MonitoringAlertStatus: MonitoringAlertStatusSchema,
    MonitoringAlertSummary: MonitoringAlertSummarySchema,
    MonitoringAlertSummaryList: MonitoringAlertSummaryListSchema,
    MonitoringDatapointsToAlert: MonitoringDatapointsToAlertSchema,
    MonitoringEvaluationPeriod: MonitoringEvaluationPeriodSchema,
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListMonitoringAlerts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmonitoringalertsModel.ListMonitoringAlertsQuery,
    headers: XAmzTargetSagemakerListmonitoringalertsModel.ListMonitoringAlertsHeaders,
    body: 'ListMonitoringAlertsRequest',
    response: { 200: 'ListMonitoringAlertsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Gets the alerts for a single monitoring schedule.',
      operationId: 'ListMonitoringAlerts',
    },
  })
