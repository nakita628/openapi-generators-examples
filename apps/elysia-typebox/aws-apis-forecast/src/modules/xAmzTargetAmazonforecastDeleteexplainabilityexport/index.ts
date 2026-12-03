import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteExplainabilityExportRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeleteexplainabilityexportModel } from './model'

export const xAmzTargetAmazonforecastDeleteexplainabilityexport = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteExplainabilityExportRequest: DeleteExplainabilityExportRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastDeleteexplainabilityexportModel.DeleteExplainabilityExportHeaders,
    body: 'DeleteExplainabilityExportRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Deletes an Explainability export.',
      operationId: 'DeleteExplainabilityExport',
    },
  })
