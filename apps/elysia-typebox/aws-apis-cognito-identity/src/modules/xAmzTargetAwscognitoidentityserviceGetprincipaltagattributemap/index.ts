import { Elysia } from 'elysia'
import {
  GetPrincipalTagAttributeMapInputSchema,
  GetPrincipalTagAttributeMapResponseSchema,
  IdentityPoolIdSchema,
  IdentityProviderNameSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PrincipalTagValueSchema,
  PrincipalTagsSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UseDefaultsSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceGetprincipaltagattributemapModel } from './model'

export const xAmzTargetAwscognitoidentityserviceGetprincipaltagattributemap = new Elysia()
  .model({
    GetPrincipalTagAttributeMapInput: GetPrincipalTagAttributeMapInputSchema,
    GetPrincipalTagAttributeMapResponse: GetPrincipalTagAttributeMapResponseSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityProviderName: IdentityProviderNameSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PrincipalTagValue: PrincipalTagValueSchema,
    PrincipalTags: PrincipalTagsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UseDefaults: UseDefaultsSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceGetprincipaltagattributemapModel.GetPrincipalTagAttributeMapHeaders,
      body: 'GetPrincipalTagAttributeMapInput',
      response: {
        200: 'GetPrincipalTagAttributeMapResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'Use <code>GetPrincipalTagAttributeMap</code> to list all mappings between <code>PrincipalTags</code> and user attributes.',
        operationId: 'GetPrincipalTagAttributeMap',
      },
    },
  )
