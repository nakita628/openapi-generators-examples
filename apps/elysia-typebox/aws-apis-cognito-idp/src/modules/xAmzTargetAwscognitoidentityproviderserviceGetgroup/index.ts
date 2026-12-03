import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  DateTypeSchema,
  DescriptionTypeSchema,
  GetGroupRequestSchema,
  GetGroupResponseSchema,
  GroupNameTypeSchema,
  GroupTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PrecedenceTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetgroupModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetgroup = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    DateType: DateTypeSchema,
    DescriptionType: DescriptionTypeSchema,
    GetGroupRequest: GetGroupRequestSchema,
    GetGroupResponse: GetGroupResponseSchema,
    GroupNameType: GroupNameTypeSchema,
    GroupType: GroupTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PrecedenceType: PrecedenceTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityproviderserviceGetgroupModel.GetGroupHeaders,
    body: 'GetGroupRequest',
    response: {
      200: 'GetGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'TooManyRequestsException',
      483: 'NotAuthorizedException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a group.</p> <p>Calling this action requires developer credentials.</p>',
      operationId: 'GetGroup',
    },
  })
