import { Elysia } from 'elysia'
import {
  AdminListGroupsForUserRequestSchema,
  AdminListGroupsForUserResponseSchema,
  ArnTypeSchema,
  DateTypeSchema,
  DescriptionTypeSchema,
  GroupListTypeSchema,
  GroupNameTypeSchema,
  GroupTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeySchema,
  PrecedenceTypeSchema,
  QueryLimitTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuser = new Elysia()
  .model({
    AdminListGroupsForUserRequest: AdminListGroupsForUserRequestSchema,
    AdminListGroupsForUserResponse: AdminListGroupsForUserResponseSchema,
    ArnType: ArnTypeSchema,
    DateType: DateTypeSchema,
    DescriptionType: DescriptionTypeSchema,
    GroupListType: GroupListTypeSchema,
    GroupNameType: GroupNameTypeSchema,
    GroupType: GroupTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKey: PaginationKeySchema,
    PrecedenceType: PrecedenceTypeSchema,
    QueryLimitType: QueryLimitTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel.AdminListGroupsForUserQuery,
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel.AdminListGroupsForUserHeaders,
      body: 'AdminListGroupsForUserRequest',
      response: {
        200: 'AdminListGroupsForUserResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'UserNotFoundException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the groups that the user belongs to.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminListGroupsForUser',
      },
    },
  )
