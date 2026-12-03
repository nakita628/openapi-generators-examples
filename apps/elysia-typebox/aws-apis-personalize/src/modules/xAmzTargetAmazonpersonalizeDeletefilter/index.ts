import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteFilterRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeletefilterModel } from './model'

export const xAmzTargetAmazonpersonalizeDeletefilter = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteFilterRequest: DeleteFilterRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeletefilterModel.DeleteFilterHeaders,
    body: 'DeleteFilterRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: { tags: [], description: 'Deletes a filter.', operationId: 'DeleteFilter' },
  })
