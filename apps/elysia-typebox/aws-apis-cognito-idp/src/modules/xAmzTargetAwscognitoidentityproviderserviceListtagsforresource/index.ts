import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolTagsTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListtagsforresourceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListtagsforresource = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValueType: TagValueTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolTagsType: UserPoolTagsTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'NotAuthorizedException',
        482: 'TooManyRequestsException',
        483: 'InvalidParameterException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the tags that are assigned to an Amazon Cognito user pool.</p> <p>A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>You can use this action up to 10 times per second, per account.</p>',
        operationId: 'ListTagsForResource',
      },
    },
  )
