import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteExplainabilityRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeleteexplainabilityModel } from './model'

export const xAmzTargetAmazonforecastDeleteexplainability = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteExplainabilityRequest: DeleteExplainabilityRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteExplainability', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDeleteexplainabilityModel.DeleteExplainabilityHeaders,
    body: 'DeleteExplainabilityRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Explainability resource.</p> <p>You can delete only predictor that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeExplainability</a> operation.</p>',
      operationId: 'DeleteExplainability',
    },
  })
