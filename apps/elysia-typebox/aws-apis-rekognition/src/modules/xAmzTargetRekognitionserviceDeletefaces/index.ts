import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  DeleteFacesRequestSchema,
  DeleteFacesResponseSchema,
  FaceIdSchema,
  FaceIdListSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UnsuccessfulFaceDeletionSchema,
  UnsuccessfulFaceDeletionReasonSchema,
  UnsuccessfulFaceDeletionReasonsSchema,
  UnsuccessfulFaceDeletionsListSchema,
  UserIdSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeletefacesModel } from './model'

export const xAmzTargetRekognitionserviceDeletefaces = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    DeleteFacesRequest: DeleteFacesRequestSchema,
    DeleteFacesResponse: DeleteFacesResponseSchema,
    FaceId: FaceIdSchema,
    FaceIdList: FaceIdListSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnsuccessfulFaceDeletion: UnsuccessfulFaceDeletionSchema,
    UnsuccessfulFaceDeletionReason: UnsuccessfulFaceDeletionReasonSchema,
    UnsuccessfulFaceDeletionReasons: UnsuccessfulFaceDeletionReasonsSchema,
    UnsuccessfulFaceDeletionsList: UnsuccessfulFaceDeletionsListSchema,
    UserId: UserIdSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteFaces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeletefacesModel.DeleteFacesHeaders,
    body: 'DeleteFacesRequest',
    response: {
      200: 'DeleteFacesResponse',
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
        '<p>Deletes faces from a collection. You specify a collection ID and an array of face IDs to remove from the collection.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteFaces</code> action.</p>',
      operationId: 'DeleteFaces',
    },
  })
