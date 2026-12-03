import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  FaceIdSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  MatchedUserSchema,
  MaxUserResultsSchema,
  PercentSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SearchUsersRequestSchema,
  SearchUsersResponseSchema,
  SearchedFaceSchema,
  SearchedUserSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  UserIdSchema,
  UserMatchSchema,
  UserMatchListSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceSearchusersModel } from './model'

export const xAmzTargetRekognitionserviceSearchusers = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    FaceId: FaceIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MatchedUser: MatchedUserSchema,
    MaxUserResults: MaxUserResultsSchema,
    Percent: PercentSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchUsersRequest: SearchUsersRequestSchema,
    SearchUsersResponse: SearchUsersResponseSchema,
    SearchedFace: SearchedFaceSchema,
    SearchedUser: SearchedUserSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserId: UserIdSchema,
    UserMatch: UserMatchSchema,
    UserMatchList: UserMatchListSchema,
    UserStatus: UserStatusSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.SearchUsers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceSearchusersModel.SearchUsersHeaders,
    body: 'SearchUsersRequest',
    response: {
      200: 'SearchUsersResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ProvisionedThroughputExceededException',
      483: 'AccessDeniedException',
      484: 'InternalServerError',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Searches for UserIDs within a collection based on a <code>FaceId</code> or <code>UserId</code>. This API can be used to find the closest UserID (with a highest similarity) to associate a face. The request must be provided with either <code>FaceId</code> or <code>UserId</code>. The operation returns an array of UserID that match the <code>FaceId</code> or <code>UserId</code>, ordered by similarity score with the highest similarity first. ',
      operationId: 'SearchUsers',
    },
  })
