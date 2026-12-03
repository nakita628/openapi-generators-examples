import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  CreateCollectionRequestSchema,
  CreateCollectionResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UIntegerSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceCreatecollectionModel } from './model'

export const xAmzTargetRekognitionserviceCreatecollection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    CreateCollectionRequest: CreateCollectionRequestSchema,
    CreateCollectionResponse: CreateCollectionResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UInteger: UIntegerSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.CreateCollection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceCreatecollectionModel.CreateCollectionHeaders,
    body: 'CreateCollectionRequest',
    response: {
      200: 'CreateCollectionResponse',
      480: 'InvalidParameterException',
      481: 'AccessDeniedException',
      482: 'InternalServerError',
      483: 'ThrottlingException',
      484: 'ProvisionedThroughputExceededException',
      485: 'ResourceAlreadyExistsException',
      486: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a collection in an AWS Region. You can add faces to the collection using the <a>IndexFaces</a> operation. </p> <p>For example, you might create collections, one for each of your application users. A user can then index faces using the <code>IndexFaces</code> operation and persist results in a specific collection. Then, a user can search the collection for faces in the user-specific container. </p> <p>When you create a collection, it is associated with the latest version of the face model version.</p> <note> <p>Collection names are case-sensitive.</p> </note> <p>This operation requires permissions to perform the <code>rekognition:CreateCollection</code> action. If you want to tag your collection, you also require permission to perform the <code>rekognition:TagResource</code> operation.</p>',
      operationId: 'CreateCollection',
    },
  })
