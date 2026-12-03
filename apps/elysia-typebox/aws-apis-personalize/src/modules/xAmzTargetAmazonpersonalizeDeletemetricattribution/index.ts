import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteMetricAttributionRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeletemetricattributionModel } from './model'

export const xAmzTargetAmazonpersonalizeDeletemetricattribution = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteMetricAttributionRequest: DeleteMetricAttributionRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeletemetricattributionModel.DeleteMetricAttributionHeaders,
    body: 'DeleteMetricAttributionRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Deletes a metric attribution.',
      operationId: 'DeleteMetricAttribution',
    },
  })
