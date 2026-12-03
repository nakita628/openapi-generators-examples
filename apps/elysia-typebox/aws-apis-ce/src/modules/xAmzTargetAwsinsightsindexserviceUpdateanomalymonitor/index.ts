import { Elysia } from 'elysia'
import {
  GenericStringSchema,
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  UpdateAnomalyMonitorRequestSchema,
  UpdateAnomalyMonitorResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceUpdateanomalymonitorModel } from './model'

export const xAmzTargetAwsinsightsindexserviceUpdateanomalymonitor = new Elysia()
  .model({
    GenericString: GenericStringSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    UnknownMonitorException: UnknownMonitorExceptionSchema,
    UpdateAnomalyMonitorRequest: UpdateAnomalyMonitorRequestSchema,
    UpdateAnomalyMonitorResponse: UpdateAnomalyMonitorResponseSchema,
  })
  .post('/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsinsightsindexserviceUpdateanomalymonitorModel.UpdateAnomalyMonitorHeaders,
    body: 'UpdateAnomalyMonitorRequest',
    response: {
      200: 'UpdateAnomalyMonitorResponse',
      480: 'LimitExceededException',
      481: 'UnknownMonitorException',
    },
    detail: {
      tags: [],
      description:
        "Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past. ",
      operationId: 'UpdateAnomalyMonitor',
    },
  })
