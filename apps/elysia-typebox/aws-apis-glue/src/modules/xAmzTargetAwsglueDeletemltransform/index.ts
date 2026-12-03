import { Elysia } from 'elysia'
import {
  DeleteMLTransformRequestSchema,
  DeleteMLTransformResponseSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletemltransformModel } from './model'

export const xAmzTargetAwsglueDeletemltransform = new Elysia()
  .model({
    DeleteMLTransformRequest: DeleteMLTransformRequestSchema,
    DeleteMLTransformResponse: DeleteMLTransformResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteMLTransform', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletemltransformModel.DeleteMLTransformHeaders,
    body: 'DeleteMLTransformRequest',
    response: {
      200: 'DeleteMLTransformResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an Glue machine learning transform. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. If you no longer need a transform, you can delete it by calling <code>DeleteMLTransforms</code>. However, any Glue jobs that still reference the deleted transform will no longer succeed.',
      operationId: 'DeleteMLTransform',
    },
  })
