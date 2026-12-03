import { Elysia } from 'elysia'
import {
  DeleteAnomalyMonitorRequestSchema,
  DeleteAnomalyMonitorResponseSchema,
  GenericStringSchema,
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceDeleteanomalymonitorModel } from './model'

export const xAmzTargetAwsinsightsindexserviceDeleteanomalymonitor = new Elysia()
  .model({
    DeleteAnomalyMonitorRequest: DeleteAnomalyMonitorRequestSchema,
    DeleteAnomalyMonitorResponse: DeleteAnomalyMonitorResponseSchema,
    GenericString: GenericStringSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    UnknownMonitorException: UnknownMonitorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsinsightsindexserviceDeleteanomalymonitorModel.DeleteAnomalyMonitorHeaders,
    body: 'DeleteAnomalyMonitorRequest',
    response: {
      200: 'DeleteAnomalyMonitorResponse',
      480: 'LimitExceededException',
      481: 'UnknownMonitorException',
    },
    detail: {
      tags: [],
      description: 'Deletes a cost anomaly monitor. ',
      operationId: 'DeleteAnomalyMonitor',
    },
  })
