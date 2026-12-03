import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  BanResponseSchema,
  ChannelConfigWithInfoSchema,
  ChannelMemberSchema,
  ChannelResponseSchema,
  CommandSchema,
  LabelThresholdsSchema,
  PushNotificationSettingsSchema,
  QueryBannedUsersRequestSchema,
  QueryBannedUsersResponseSchema,
  SortParamSchema,
  ThresholdsSchema,
  UserObjectSchema,
} from '../../components/schemas'
import { QueryBannedUsersModel } from './model'

export const queryBannedUsers = new Elysia()
  .model({
    APIError: APIErrorSchema,
    BanResponse: BanResponseSchema,
    ChannelConfigWithInfo: ChannelConfigWithInfoSchema,
    ChannelMember: ChannelMemberSchema,
    ChannelResponse: ChannelResponseSchema,
    Command: CommandSchema,
    LabelThresholds: LabelThresholdsSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    QueryBannedUsersRequest: QueryBannedUsersRequestSchema,
    QueryBannedUsersResponse: QueryBannedUsersResponseSchema,
    SortParam: SortParamSchema,
    Thresholds: ThresholdsSchema,
    UserObject: UserObjectSchema,
  })
  .get('/query_banned_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryBannedUsersModel.QueryBannedUsersQuery,
    response: { 200: 'QueryBannedUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'Moderation'],
      summary: 'Query Banned Users',
      description: 'Find and filter channel scoped or global user bans',
      operationId: 'QueryBannedUsers',
    },
  })
