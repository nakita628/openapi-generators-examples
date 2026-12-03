import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolTagsTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceTagresourceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceTagresource = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValueType: TagValueTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolTagsType: UserPoolTagsTypeSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityproviderserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'NotAuthorizedException',
      482: 'TooManyRequestsException',
      483: 'InvalidParameterException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a key and value, both of which you define. A key is a general category for more specific values. For example, if you have two versions of a user pool, one for testing and another for production, you might assign an <code>Environment</code> tag key to both user pools. The value of this key might be <code>Test</code> for one user pool, and <code>Production</code> for the other.</p> <p>Tags are useful for cost tracking and access control. You can activate your tags so that they appear on the Billing and Cost Management console, where you can track the costs associated with your user pools. In an Identity and Access Management policy, you can constrain permissions for user pools based on specific tags or tag values.</p> <p>You can use this action up to 5 times per second, per account. A user pool can have as many as 50 tags.</p>',
      operationId: 'TagResource',
    },
  })
