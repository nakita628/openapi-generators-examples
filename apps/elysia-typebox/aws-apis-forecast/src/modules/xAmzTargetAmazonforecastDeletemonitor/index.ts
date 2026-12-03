import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteMonitorRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeletemonitorModel } from './model'

export const xAmzTargetAmazonforecastDeletemonitor = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteMonitorRequest: DeleteMonitorRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteMonitor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDeletemonitorModel.DeleteMonitorHeaders,
    body: 'DeleteMonitorRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a monitor resource. You can only delete a monitor resource with a status of <code>ACTIVE</code>, <code>ACTIVE_STOPPED</code>, <code>CREATE_FAILED</code>, or <code>CREATE_STOPPED</code>.',
      operationId: 'DeleteMonitor',
    },
  })
