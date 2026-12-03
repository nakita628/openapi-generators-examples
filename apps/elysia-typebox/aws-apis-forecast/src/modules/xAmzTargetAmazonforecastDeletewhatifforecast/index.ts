import { Elysia, t } from 'elysia'
import {
  DeleteWhatIfForecastRequestSchema,
  InvalidInputExceptionSchema,
  LongArnSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeletewhatifforecastModel } from './model'

export const xAmzTargetAmazonforecastDeletewhatifforecast = new Elysia()
  .model({
    DeleteWhatIfForecastRequest: DeleteWhatIfForecastRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LongArn: LongArnSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDeletewhatifforecastModel.DeleteWhatIfForecastHeaders,
    body: 'DeleteWhatIfForecastRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a what-if forecast created using the <a>CreateWhatIfForecast</a> operation. You can delete only what-if forecasts that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeWhatIfForecast</a> operation. </p> <p>You can't delete a what-if forecast while it is being exported. After a what-if forecast is deleted, you can no longer query the what-if analysis.</p>",
      operationId: 'DeleteWhatIfForecast',
    },
  })
