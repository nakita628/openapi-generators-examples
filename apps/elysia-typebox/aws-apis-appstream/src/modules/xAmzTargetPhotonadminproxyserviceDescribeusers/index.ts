import { Elysia } from 'elysia'
import {
  ArnSchema,
  AuthenticationTypeSchema,
  BooleanSchema,
  DescribeUsersRequestSchema,
  DescribeUsersResultSchema,
  IntegerSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  UserSchema,
  UserAttributeValueSchema,
  UserListSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeusersModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeusers = new Elysia()
  .model({
    Arn: ArnSchema,
    AuthenticationType: AuthenticationTypeSchema,
    Boolean: BooleanSchema,
    DescribeUsersRequest: DescribeUsersRequestSchema,
    DescribeUsersResult: DescribeUsersResultSchema,
    Integer: IntegerSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    User: UserSchema,
    UserAttributeValue: UserAttributeValueSchema,
    UserList: UserListSchema,
    Username: UsernameSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDescribeusersModel.DescribeUsersHeaders,
    body: 'DescribeUsersRequest',
    response: {
      200: 'DescribeUsersResult',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterCombinationException',
      482: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list that describes one or more specified users in the user pool.',
      operationId: 'DescribeUsers',
    },
  })
