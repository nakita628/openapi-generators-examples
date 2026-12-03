import { Elysia } from 'elysia'
import {
  MonitoringAlertNameSchema,
  MonitoringDatapointsToAlertSchema,
  MonitoringEvaluationPeriodSchema,
  MonitoringScheduleArnSchema,
  MonitoringScheduleNameSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  UpdateMonitoringAlertRequestSchema,
  UpdateMonitoringAlertResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatemonitoringalertModel } from './model'

export const xAmzTargetSagemakerUpdatemonitoringalert = new Elysia()
  .model({
    MonitoringAlertName: MonitoringAlertNameSchema,
    MonitoringDatapointsToAlert: MonitoringDatapointsToAlertSchema,
    MonitoringEvaluationPeriod: MonitoringEvaluationPeriodSchema,
    MonitoringScheduleArn: MonitoringScheduleArnSchema,
    MonitoringScheduleName: MonitoringScheduleNameSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateMonitoringAlertRequest: UpdateMonitoringAlertRequestSchema,
    UpdateMonitoringAlertResponse: UpdateMonitoringAlertResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateMonitoringAlert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatemonitoringalertModel.UpdateMonitoringAlertHeaders,
    body: 'UpdateMonitoringAlertRequest',
    response: {
      200: 'UpdateMonitoringAlertResponse',
      480: 'ResourceLimitExceeded',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description: 'Update the parameters of a model monitor alert.',
      operationId: 'UpdateMonitoringAlert',
    },
  })
