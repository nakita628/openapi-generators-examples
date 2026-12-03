import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopResourceRequestSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastStopresourceModel } from './model'

export const xAmzTargetAmazonforecastStopresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopResourceRequest: StopResourceRequestSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.StopResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastStopresourceModel.StopResourceHeaders,
    body: 'StopResourceRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'LimitExceededException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops a resource.</p> <p>The resource undergoes the following states: <code>CREATE_STOPPING</code> and <code>CREATE_STOPPED</code>. You cannot resume a resource once it has been stopped.</p> <p>This operation can be applied to the following resources (and their corresponding child resources):</p> <ul> <li> <p>Dataset Import Job</p> </li> <li> <p>Predictor Job</p> </li> <li> <p>Forecast Job</p> </li> <li> <p>Forecast Export Job</p> </li> <li> <p>Predictor Backtest Export Job</p> </li> <li> <p>Explainability Job</p> </li> <li> <p>Explainability Export Job</p> </li> </ul>',
      operationId: 'StopResource',
    },
  })
