import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ChannelMemberSchema,
  MembersResponseSchema,
  PushNotificationSettingsSchema,
  QueryMembersRequestSchema,
  SortParamSchema,
  UserObjectSchema,
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ChannelMember: ChannelMemberSchema,
    MembersResponse: MembersResponseSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    QueryMembersRequest: QueryMembersRequestSchema,
    SortParam: SortParamSchema,
    UserObject: UserObjectSchema,
  })
  .get('/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: MembersModel.QueryMembersQuery,
    response: { 200: 'MembersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Channels'],
      summary: 'Query members',
      description: 'Find and filter channel members',
      operationId: 'QueryMembers',
    },
  })
