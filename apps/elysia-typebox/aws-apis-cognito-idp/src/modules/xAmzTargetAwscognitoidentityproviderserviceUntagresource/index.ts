import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeysTypeSchema,
  TooManyRequestsExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UserPoolTagsListTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceUntagresourceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceUntagresource = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKeysType: TagKeysTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    UserPoolTagsListType: UserPoolTagsListTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceUntagresourceModel.UntagResourceHeaders,
      body: 'UntagResourceRequest',
      response: {
        200: 'UntagResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'NotAuthorizedException',
        482: 'TooManyRequestsException',
        483: 'InvalidParameterException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'Removes the specified tags from an Amazon Cognito user pool. You can use this action up to 5 times per second, per account.',
        operationId: 'UntagResource',
      },
    },
  )
