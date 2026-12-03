import { Elysia } from 'elysia'
import {
  ARNStringSchema,
  ClassicFlowSchema,
  CognitoIdentityProviderSchema,
  CognitoIdentityProviderClientIdSchema,
  CognitoIdentityProviderListSchema,
  CognitoIdentityProviderNameSchema,
  CognitoIdentityProviderTokenCheckSchema,
  DescribeIdentityPoolInputSchema,
  DeveloperProviderNameSchema,
  IdentityPoolSchema,
  IdentityPoolIdSchema,
  IdentityPoolNameSchema,
  IdentityPoolTagsTypeSchema,
  IdentityPoolUnauthenticatedSchema,
  IdentityProviderIdSchema,
  IdentityProvidersSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  OIDCProviderListSchema,
  ResourceNotFoundExceptionSchema,
  SAMLProviderListSchema,
  TagValueTypeSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceDescribeidentitypoolModel } from './model'

export const xAmzTargetAwscognitoidentityserviceDescribeidentitypool = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    ClassicFlow: ClassicFlowSchema,
    CognitoIdentityProvider: CognitoIdentityProviderSchema,
    CognitoIdentityProviderClientId: CognitoIdentityProviderClientIdSchema,
    CognitoIdentityProviderList: CognitoIdentityProviderListSchema,
    CognitoIdentityProviderName: CognitoIdentityProviderNameSchema,
    CognitoIdentityProviderTokenCheck: CognitoIdentityProviderTokenCheckSchema,
    DescribeIdentityPoolInput: DescribeIdentityPoolInputSchema,
    DeveloperProviderName: DeveloperProviderNameSchema,
    IdentityPool: IdentityPoolSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityPoolName: IdentityPoolNameSchema,
    IdentityPoolTagsType: IdentityPoolTagsTypeSchema,
    IdentityPoolUnauthenticated: IdentityPoolUnauthenticatedSchema,
    IdentityProviderId: IdentityProviderIdSchema,
    IdentityProviders: IdentityProvidersSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    OIDCProviderList: OIDCProviderListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SAMLProviderList: SAMLProviderListSchema,
    TagValueType: TagValueTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceDescribeidentitypoolModel.DescribeIdentityPoolHeaders,
      body: 'DescribeIdentityPoolInput',
      response: {
        200: 'IdentityPool',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'DescribeIdentityPool',
      },
    },
  )
