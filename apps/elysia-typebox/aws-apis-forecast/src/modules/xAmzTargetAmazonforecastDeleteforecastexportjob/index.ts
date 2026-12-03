import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteForecastExportJobRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeleteforecastexportjobModel } from './model'

export const xAmzTargetAmazonforecastDeleteforecastexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteForecastExportJobRequest: DeleteForecastExportJobRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteForecastExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDeleteforecastexportjobModel.DeleteForecastExportJobHeaders,
    body: 'DeleteForecastExportJobRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a forecast export job created using the <a>CreateForecastExportJob</a> operation. You can delete only export jobs that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeForecastExportJob</a> operation.',
      operationId: 'DeleteForecastExportJob',
    },
  })
