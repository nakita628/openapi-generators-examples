import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  DateTypeSchema,
  DescriptionTypeSchema,
  GroupListTypeSchema,
  GroupNameTypeSchema,
  GroupTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListGroupsRequestSchema,
  ListGroupsResponseSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeySchema,
  PrecedenceTypeSchema,
  QueryLimitTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListgroupsModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListgroups = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    DateType: DateTypeSchema,
    DescriptionType: DescriptionTypeSchema,
    GroupListType: GroupListTypeSchema,
    GroupNameType: GroupNameTypeSchema,
    GroupType: GroupTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListGroupsRequest: ListGroupsRequestSchema,
    ListGroupsResponse: ListGroupsResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKey: PaginationKeySchema,
    PrecedenceType: PrecedenceTypeSchema,
    QueryLimitType: QueryLimitTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwscognitoidentityproviderserviceListgroupsModel.ListGroupsQuery,
      headers: XAmzTargetAwscognitoidentityproviderserviceListgroupsModel.ListGroupsHeaders,
      body: 'ListGroupsRequest',
      response: {
        200: 'ListGroupsResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the groups associated with a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'ListGroups',
      },
    },
  )
