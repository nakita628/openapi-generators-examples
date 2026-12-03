import { Elysia } from 'elysia'
import {
  ChannelSchema,
  ChannelTypeSchema,
  ConversationIdSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  LegIdSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  TimestampSchema,
  UserIdSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Channel: ChannelSchema,
    ChannelType: ChannelTypeSchema,
    ConversationId: ConversationIdSchema,
    DisplayName: DisplayNameSchema,
    DisplayNameUser: DisplayNameUserSchema,
    Href: HrefSchema,
    HrefUser: HrefUserSchema,
    ImageUrl: ImageUrlSchema,
    LegId: LegIdSchema,
    MemberId: MemberIdSchema,
    MemberState: MemberStateSchema,
    NameConversation: NameConversationSchema,
    NameUser: NameUserSchema,
    Timestamp: TimestampSchema,
    UserId: UserIdSchema,
  })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getUsersResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List users',
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/users](/api/conversation.v2#get-users).',
      operationId: 'getUsers',
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.createUserBody,
    response: { 200: UsersModel.createUserResponse200 },
    detail: {
      tags: ['user'],
      summary: 'Create a user',
      description: 'Note: Users must be created with an admin JWT.',
      operationId: 'createUser',
    },
  })
  .get('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    response: { 200: UsersModel.getUserResponse200 },
    detail: { tags: ['user'], summary: 'Retrieve a user', operationId: 'getUser' },
  })
  .put('/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    body: UsersModel.updateUserBody,
    response: { 200: UsersModel.updateUserResponse200 },
    detail: { tags: ['user'], summary: 'Update a user', operationId: 'updateUser' },
  })
  .delete('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserParams,
    response: { 200: UsersModel.deleteUserResponse200 },
    detail: { tags: ['user'], summary: 'Delete a user', operationId: 'deleteUser' },
  })
  .get('/users/:user_id/conversations', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getuserConversationsParams,
    response: { 200: UsersModel.getuserConversationsResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List user conversations',
      operationId: 'getuserConversations',
    },
  })
