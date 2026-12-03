import { Elysia, t } from 'elysia'
import {
  AppInstanceUserSchema,
  BadRequestExceptionSchema,
  ChimeArnSchema,
  ConflictExceptionSchema,
  CreateAppInstanceUserResponseSchema,
  DescribeAppInstanceUserResponseSchema,
  ForbiddenExceptionSchema,
  MetadataSchema,
  ResourceLimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottledClientExceptionSchema,
  TimestampSchema,
  UnauthorizedClientExceptionSchema,
  UpdateAppInstanceUserResponseSchema,
  UserNameSchema,
} from '../../components/schemas'
import { AppInstanceUsersModel } from './model'

export const appInstanceUsers = new Elysia()
  .model({
    AppInstanceUser: AppInstanceUserSchema,
    BadRequestException: BadRequestExceptionSchema,
    ChimeArn: ChimeArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateAppInstanceUserResponse: CreateAppInstanceUserResponseSchema,
    DescribeAppInstanceUserResponse: DescribeAppInstanceUserResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    Metadata: MetadataSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UpdateAppInstanceUserResponse: UpdateAppInstanceUserResponseSchema,
    UserName: UserNameSchema,
  })
  .post('/app-instance-users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppInstanceUsersModel.CreateAppInstanceUserHeaders,
    body: AppInstanceUsersModel.CreateAppInstanceUserBody,
    response: {
      201: 'CreateAppInstanceUserResponse',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'ForbiddenException',
      483: 'ResourceLimitExceededException',
      484: 'ThrottledClientException',
      485: 'UnauthorizedClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Creates a user under an Amazon Chime <code>AppInstance</code>. The request consists of a unique <code>appInstanceUserId</code> and <code>Name</code> for that user.',
      operationId: 'CreateAppInstanceUser',
    },
  })
  .get('/app-instance-users/:appInstanceUserArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AppInstanceUsersModel.DescribeAppInstanceUserParams,
    headers: AppInstanceUsersModel.DescribeAppInstanceUserHeaders,
    response: {
      200: 'DescribeAppInstanceUserResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'ThrottledClientException',
      483: 'UnauthorizedClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Returns the full details of an <code>AppInstanceUser</code>.',
      operationId: 'DescribeAppInstanceUser',
    },
  })
  .put('/app-instance-users/:appInstanceUserArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AppInstanceUsersModel.UpdateAppInstanceUserParams,
    headers: AppInstanceUsersModel.UpdateAppInstanceUserHeaders,
    body: AppInstanceUsersModel.UpdateAppInstanceUserBody,
    response: {
      200: 'UpdateAppInstanceUserResponse',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'ForbiddenException',
      483: 'ThrottledClientException',
      484: 'UnauthorizedClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Updates the details of an <code>AppInstanceUser</code>. You can update names and metadata.',
      operationId: 'UpdateAppInstanceUser',
    },
  })
  .delete('/app-instance-users/:appInstanceUserArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AppInstanceUsersModel.DeleteAppInstanceUserParams,
    headers: AppInstanceUsersModel.DeleteAppInstanceUserHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'ThrottledClientException',
      483: 'UnauthorizedClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Deletes an <code>AppInstanceUser</code>.',
      operationId: 'DeleteAppInstanceUser',
    },
  })
