import { Elysia } from 'elysia'
import {
  IdentityPoolIdSchema,
  IdentityProviderNameSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PrincipalTagValueSchema,
  PrincipalTagsSchema,
  ResourceNotFoundExceptionSchema,
  SetPrincipalTagAttributeMapInputSchema,
  SetPrincipalTagAttributeMapResponseSchema,
  TooManyRequestsExceptionSchema,
  UseDefaultsSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceSetprincipaltagattributemapModel } from './model'

export const xAmzTargetAwscognitoidentityserviceSetprincipaltagattributemap = new Elysia()
  .model({
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityProviderName: IdentityProviderNameSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PrincipalTagValue: PrincipalTagValueSchema,
    PrincipalTags: PrincipalTagsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetPrincipalTagAttributeMapInput: SetPrincipalTagAttributeMapInputSchema,
    SetPrincipalTagAttributeMapResponse: SetPrincipalTagAttributeMapResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UseDefaults: UseDefaultsSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceSetprincipaltagattributemapModel.SetPrincipalTagAttributeMapHeaders,
      body: 'SetPrincipalTagAttributeMapInput',
      response: {
        200: 'SetPrincipalTagAttributeMapResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'You can use this operation to use default (username and clientID) attribute or custom attribute mappings.',
        operationId: 'SetPrincipalTagAttributeMap',
      },
    },
  )
