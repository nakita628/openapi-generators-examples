import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  CollectionIdListSchema,
  FaceModelVersionListSchema,
  InternalServerErrorSchema,
  InvalidPaginationTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListCollectionsRequestSchema,
  ListCollectionsResponseSchema,
  PageSizeSchema,
  PaginationTokenSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceListcollectionsModel } from './model'

export const xAmzTargetRekognitionserviceListcollections = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    CollectionIdList: CollectionIdListSchema,
    FaceModelVersionList: FaceModelVersionListSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListCollectionsRequest: ListCollectionsRequestSchema,
    ListCollectionsResponse: ListCollectionsResponseSchema,
    PageSize: PageSizeSchema,
    PaginationToken: PaginationTokenSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.ListCollections', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRekognitionserviceListcollectionsModel.ListCollectionsQuery,
    headers: XAmzTargetRekognitionserviceListcollectionsModel.ListCollectionsHeaders,
    body: 'ListCollectionsRequest',
    response: {
      200: 'ListCollectionsResponse',
      480: 'InvalidParameterException',
      481: 'AccessDeniedException',
      482: 'InternalServerError',
      483: 'ThrottlingException',
      484: 'ProvisionedThroughputExceededException',
      485: 'InvalidPaginationTokenException',
      486: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns list of collection IDs in your account. If the result is truncated, the response also provides a <code>NextToken</code> that you can use in the subsequent request to fetch the next set of collection IDs.</p> <p>For an example, see Listing collections in the Amazon Rekognition Developer Guide.</p> <p>This operation requires permissions to perform the <code>rekognition:ListCollections</code> action.</p>',
      operationId: 'ListCollections',
    },
  })
