import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  DeleteCollectionRequestSchema,
  DeleteCollectionResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UIntegerSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeletecollectionModel } from './model'

export const xAmzTargetRekognitionserviceDeletecollection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    DeleteCollectionRequest: DeleteCollectionRequestSchema,
    DeleteCollectionResponse: DeleteCollectionResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UInteger: UIntegerSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteCollection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeletecollectionModel.DeleteCollectionHeaders,
    body: 'DeleteCollectionRequest',
    response: {
      200: 'DeleteCollectionResponse',
      480: 'InvalidParameterException',
      481: 'AccessDeniedException',
      482: 'InternalServerError',
      483: 'ThrottlingException',
      484: 'ProvisionedThroughputExceededException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified collection. Note that this operation removes all faces in the collection. For an example, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/delete-collection-procedure.html">Deleting a collection</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteCollection</code> action.</p>',
      operationId: 'DeleteCollection',
    },
  })
