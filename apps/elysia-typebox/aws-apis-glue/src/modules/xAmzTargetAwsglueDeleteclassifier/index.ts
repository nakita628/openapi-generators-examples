import { Elysia } from 'elysia'
import {
  DeleteClassifierRequestSchema,
  DeleteClassifierResponseSchema,
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteclassifierModel } from './model'

export const xAmzTargetAwsglueDeleteclassifier = new Elysia()
  .model({
    DeleteClassifierRequest: DeleteClassifierRequestSchema,
    DeleteClassifierResponse: DeleteClassifierResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteClassifier', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteclassifierModel.DeleteClassifierHeaders,
    body: 'DeleteClassifierRequest',
    response: {
      200: 'DeleteClassifierResponse',
      480: 'EntityNotFoundException',
      481: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Removes a classifier from the Data Catalog.',
      operationId: 'DeleteClassifier',
    },
  })
