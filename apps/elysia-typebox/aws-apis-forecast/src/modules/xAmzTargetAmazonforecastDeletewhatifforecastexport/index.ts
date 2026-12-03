import { Elysia, t } from 'elysia'
import {
  DeleteWhatIfForecastExportRequestSchema,
  InvalidInputExceptionSchema,
  LongArnSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeletewhatifforecastexportModel } from './model'

export const xAmzTargetAmazonforecastDeletewhatifforecastexport = new Elysia()
  .model({
    DeleteWhatIfForecastExportRequest: DeleteWhatIfForecastExportRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LongArn: LongArnSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastDeletewhatifforecastexportModel.DeleteWhatIfForecastExportHeaders,
    body: 'DeleteWhatIfForecastExportRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a what-if forecast export created using the <a>CreateWhatIfForecastExport</a> operation. You can delete only what-if forecast exports that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeWhatIfForecastExport</a> operation. ',
      operationId: 'DeleteWhatIfForecastExport',
    },
  })
