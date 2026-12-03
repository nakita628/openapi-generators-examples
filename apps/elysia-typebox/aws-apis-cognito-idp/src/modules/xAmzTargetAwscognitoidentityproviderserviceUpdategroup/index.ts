import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  DateTypeSchema,
  DescriptionTypeSchema,
  GroupNameTypeSchema,
  GroupTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PrecedenceTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateGroupRequestSchema,
  UpdateGroupResponseSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceUpdategroupModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceUpdategroup = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    DateType: DateTypeSchema,
    DescriptionType: DescriptionTypeSchema,
    GroupNameType: GroupNameTypeSchema,
    GroupType: GroupTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PrecedenceType: PrecedenceTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateGroupRequest: UpdateGroupRequestSchema,
    UpdateGroupResponse: UpdateGroupResponseSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityproviderserviceUpdategroupModel.UpdateGroupHeaders,
    body: 'UpdateGroupRequest',
    response: {
      200: 'UpdateGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'TooManyRequestsException',
      483: 'NotAuthorizedException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified group with the specified attributes.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      operationId: 'UpdateGroup',
    },
  })
