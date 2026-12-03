import { Elysia } from 'elysia'
import {
  DeveloperProviderNameSchema,
  DeveloperUserIdentifierSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  MergeDeveloperIdentitiesInputSchema,
  MergeDeveloperIdentitiesResponseSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceMergedeveloperidentitiesModel } from './model'

export const xAmzTargetAwscognitoidentityserviceMergedeveloperidentities = new Elysia()
  .model({
    DeveloperProviderName: DeveloperProviderNameSchema,
    DeveloperUserIdentifier: DeveloperUserIdentifierSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MergeDeveloperIdentitiesInput: MergeDeveloperIdentitiesInputSchema,
    MergeDeveloperIdentitiesResponse: MergeDeveloperIdentitiesResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceMergedeveloperidentitiesModel.MergeDeveloperIdentitiesHeaders,
      body: 'MergeDeveloperIdentitiesInput',
      response: {
        200: 'MergeDeveloperIdentitiesResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Merges two users having different <code>IdentityId</code>s, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (<code>SourceUserIdentifier</code>) with the <code>IdentityId</code> of the <code>DestinationUserIdentifier</code>. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown.</p> <p>The number of linked logins is limited to 20. So, the number of linked logins for the source user, <code>SourceUserIdentifier</code>, and the destination user, <code>DestinationUserIdentifier</code>, together should not be larger than 20. Otherwise, an exception will be thrown.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'MergeDeveloperIdentities',
      },
    },
  )
