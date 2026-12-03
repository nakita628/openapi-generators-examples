import { Elysia } from 'elysia'
import {
  DeleteEntityRecognizerRequestSchema,
  DeleteEntityRecognizerResponseSchema,
  EntityRecognizerArnSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DeleteentityrecognizerModel } from './model'

export const xAmzTargetComprehend20171127Deleteentityrecognizer = new Elysia()
  .model({
    DeleteEntityRecognizerRequest: DeleteEntityRecognizerRequestSchema,
    DeleteEntityRecognizerResponse: DeleteEntityRecognizerResponseSchema,
    EntityRecognizerArn: EntityRecognizerArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DeleteEntityRecognizer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DeleteentityrecognizerModel.DeleteEntityRecognizerHeaders,
    body: 'DeleteEntityRecognizerRequest',
    response: {
      200: 'DeleteEntityRecognizerResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceUnavailableException',
      484: 'ResourceInUseException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an entity recognizer.</p> <p>Only those recognizers that are in terminated states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a <code>ResourceInUseException</code> will be returned.</p> <p>This is an asynchronous action that puts the recognizer into a DELETING state, and it is then removed by a background job. Once removed, the recognizer disappears from your account and is no longer available for use. </p>',
      operationId: 'DeleteEntityRecognizer',
    },
  })
