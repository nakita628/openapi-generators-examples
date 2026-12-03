import { Elysia } from 'elysia'
import {
  ARNStringSchema,
  IdentityPoolTagsTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceResponseSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueTypeSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceListtagsforresourceModel } from './model'

export const xAmzTargetAwscognitoidentityserviceListtagsforresource = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    IdentityPoolTagsType: IdentityPoolTagsTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValueType: TagValueTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'TooManyRequestsException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are assigned to an Amazon Cognito identity pool.</p> <p>A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>You can use this action up to 10 times per second, per account.</p>',
      operationId: 'ListTagsForResource',
    },
  })
