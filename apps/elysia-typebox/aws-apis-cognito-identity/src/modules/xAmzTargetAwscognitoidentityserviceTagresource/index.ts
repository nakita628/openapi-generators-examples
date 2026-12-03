import { Elysia } from 'elysia'
import {
  ARNStringSchema,
  IdentityPoolTagsTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagResourceInputSchema,
  TagResourceResponseSchema,
  TagValueTypeSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceTagresourceModel } from './model'

export const xAmzTargetAwscognitoidentityserviceTagresource = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    IdentityPoolTagsType: IdentityPoolTagsTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagResourceInput: TagResourceInputSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValueType: TagValueTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'TooManyRequestsException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns a set of tags to the specified Amazon Cognito identity pool. A tag is a label that you can use to categorize and manage identity pools in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a key and value, both of which you define. A key is a general category for more specific values. For example, if you have two versions of an identity pool, one for testing and another for production, you might assign an <code>Environment</code> tag key to both identity pools. The value of this key might be <code>Test</code> for one identity pool and <code>Production</code> for the other.</p> <p>Tags are useful for cost tracking and access control. You can activate your tags so that they appear on the Billing and Cost Management console, where you can track the costs associated with your identity pools. In an IAM policy, you can constrain permissions for identity pools based on specific tags or tag values.</p> <p>You can use this action up to 5 times per second, per account. An identity pool can have as many as 50 tags.</p>',
      operationId: 'TagResource',
    },
  })
