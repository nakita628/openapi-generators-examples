import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CreateGroupRequestSchema,
  CreateGroupResponseSchema,
  DateTypeSchema,
  DescriptionTypeSchema,
  GroupExistsExceptionSchema,
  GroupNameTypeSchema,
  GroupTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  PrecedenceTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceCreategroupModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceCreategroup = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CreateGroupRequest: CreateGroupRequestSchema,
    CreateGroupResponse: CreateGroupResponseSchema,
    DateType: DateTypeSchema,
    DescriptionType: DescriptionTypeSchema,
    GroupExistsException: GroupExistsExceptionSchema,
    GroupNameType: GroupNameTypeSchema,
    GroupType: GroupTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PrecedenceType: PrecedenceTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityproviderserviceCreategroupModel.CreateGroupHeaders,
    body: 'CreateGroupRequest',
    response: {
      200: 'CreateGroupResponse',
      480: 'InvalidParameterException',
      481: 'GroupExistsException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
      484: 'LimitExceededException',
      485: 'NotAuthorizedException',
      486: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new group in the specified user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      operationId: 'CreateGroup',
    },
  })
