import { Elysia } from 'elysia'
import {
  ArnSchema,
  ClientRequestTokenSchema,
  ConcurrentModificationExceptionSchema,
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  EmailSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UserFirstNameSchema,
  UserLastNameSchema,
  UserUserIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreateuserModel } from './model'

export const xAmzTargetAlexaforbusinessCreateuser = new Elysia()
  .model({
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateUserRequest: CreateUserRequestSchema,
    CreateUserResponse: CreateUserResponseSchema,
    Email: EmailSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UserFirstName: UserFirstNameSchema,
    UserLastName: UserLastNameSchema,
    UserUserId: UserUserIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessCreateuserModel.CreateUserHeaders,
    body: 'CreateUserRequest',
    response: {
      200: 'CreateUserResponse',
      480: 'ResourceInUseException',
      481: 'LimitExceededException',
      482: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Creates a user.', operationId: 'CreateUser' },
  })
