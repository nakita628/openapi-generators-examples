import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeletePredictorBacktestExportJobRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeletepredictorbacktestexportjobModel } from './model'

export const xAmzTargetAmazonforecastDeletepredictorbacktestexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    DeletePredictorBacktestExportJobRequest: DeletePredictorBacktestExportJobRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonForecast.DeletePredictorBacktestExportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonforecastDeletepredictorbacktestexportjobModel.DeletePredictorBacktestExportJobHeaders,
      body: 'DeletePredictorBacktestExportJobRequest',
      response: {
        200: t.Void(),
        480: 'InvalidInputException',
        481: 'ResourceNotFoundException',
        482: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description: 'Deletes a predictor backtest export job.',
        operationId: 'DeletePredictorBacktestExportJob',
      },
    },
  )
