import { Elysia } from 'elysia'
import {
  ARNStringSchema,
  IdentityPoolTagsListTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeysTypeSchema,
  TooManyRequestsExceptionSchema,
  UntagResourceInputSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceUntagresourceModel } from './model'

export const xAmzTargetAwscognitoidentityserviceUntagresource = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    IdentityPoolTagsListType: IdentityPoolTagsListTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKeysType: TagKeysTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UntagResourceInput: UntagResourceInputSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'TooManyRequestsException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified Amazon Cognito identity pool. You can use this action up to 5 times per second, per account',
      operationId: 'UntagResource',
    },
  })
