import { Elysia, t } from 'elysia'
import {
  BotInformationSchema,
  ChannelSchema,
  DataChangeUsernameSchema,
  DataEditUserSchema,
  DataSendFriendRequestSchema,
  DataUserProfileSchema,
  ErrorSchema,
  FieldsUserSchema,
  FileSchema,
  FlagResponseSchema,
  MetadataSchema,
  MutualResponseSchema,
  OverrideFieldSchema,
  PresenceSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  UserSchema,
  UserProfileSchema,
  UserStatusSchema,
  VoiceInformationSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    BotInformation: BotInformationSchema,
    Channel: ChannelSchema,
    DataChangeUsername: DataChangeUsernameSchema,
    DataEditUser: DataEditUserSchema,
    DataSendFriendRequest: DataSendFriendRequestSchema,
    DataUserProfile: DataUserProfileSchema,
    Error: ErrorSchema,
    FieldsUser: FieldsUserSchema,
    File: FileSchema,
    FlagResponse: FlagResponseSchema,
    Metadata: MetadataSchema,
    MutualResponse: MutualResponseSchema,
    OverrideField: OverrideFieldSchema,
    Presence: PresenceSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    User: UserSchema,
    UserProfile: UserProfileSchema,
    UserStatus: UserStatusSchema,
    VoiceInformation: VoiceInformationSchema,
  })
  .get('/users/@me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['User Information'],
      summary: 'Fetch Self',
      description: 'Retrieve your user information.',
      operationId: 'fetch_self_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/users/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.fetch_user_fetchParams,
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['User Information'],
      summary: 'Fetch User',
      description: "Retrieve a user's information.",
      operationId: 'fetch_user_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/users/:target', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.edit_user_editParams,
    body: 'DataEditUser',
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['User Information'],
      summary: 'Edit User',
      description: 'Edit currently authenticated user.',
      operationId: 'edit_user_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/users/:target/flags', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.fetch_user_flags_fetch_user_flagsParams,
    response: { 200: 'FlagResponse', default: 'Error' },
    detail: {
      tags: ['User Information'],
      summary: 'Fetch User Flags',
      description: "Retrieve a user's flags.",
      operationId: 'fetch_user_flags_fetch_user_flags',
    },
  })
  .patch('/users/@me/username', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataChangeUsername',
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['User Information'],
      summary: 'Change Username',
      description: 'Change your username.',
      operationId: 'change_username_change_username',
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    },
  })
  .get('/users/:target/default_avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_default_avatar_default_avatarParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['User Information'],
      summary: 'Fetch Default Avatar',
      description: 'This returns a default avatar based on the given id.',
      operationId: 'get_default_avatar_default_avatar',
    },
  })
  .get('/users/:target/profile', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.fetch_profile_profileParams,
    response: { 200: 'UserProfile', default: 'Error' },
    detail: {
      tags: ['User Information'],
      summary: 'Fetch User Profile',
      description:
        "Retrieve a user's profile data.\n\nWill fail if you do not have permission to access the other user's profile.",
      operationId: 'fetch_profile_profile',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/users/dms', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.fetch_dms_direct_messagesResponse200, default: 'Error' },
    detail: {
      tags: ['Direct Messaging'],
      summary: 'Fetch Direct Message Channels',
      description:
        'This fetches your direct messages, including any DM and group DM conversations.',
      operationId: 'fetch_dms_direct_messages',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/users/:target/dm', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.open_dm_open_dmParams,
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Direct Messaging'],
      summary: 'Open Direct Message',
      description:
        'Open a DM with another user.\n\nIf the target is oneself, a saved messages channel is returned.',
      operationId: 'open_dm_open_dm',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/users/:target/mutual', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.find_mutual_mutualParams,
    response: { 200: 'MutualResponse', default: 'Error' },
    detail: {
      tags: ['Relationships'],
      summary: 'Fetch Mutual Friends, Servers, Groups and DMs',
      description: 'Retrieve a list of mutual friends, servers, groups and DMs with another user.',
      operationId: 'find_mutual_mutual',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/users/:target/friend', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.add_friend_addParams,
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['Relationships'],
      summary: 'Accept Friend Request',
      description: "Accept another user's friend request.",
      operationId: 'add_friend_add',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/users/:target/friend', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.remove_friend_removeParams,
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['Relationships'],
      summary: 'Deny Friend Request / Remove Friend',
      description: "Denies another user's friend request or removes an existing friend.",
      operationId: 'remove_friend_remove',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/users/:target/block', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.block_user_blockParams,
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['Relationships'],
      summary: 'Block User',
      description: 'Block another user by their id.',
      operationId: 'block_user_block',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/users/:target/block', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unblock_user_unblockParams,
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['Relationships'],
      summary: 'Unblock User',
      description: 'Unblock another user by their id.',
      operationId: 'unblock_user_unblock',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/users/friend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataSendFriendRequest',
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['Relationships'],
      summary: 'Send Friend Request',
      description: 'Send a friend request to another user.',
      operationId: 'send_friend_request_send_friend_request',
      security: [{ 'Session Token': [] }],
    },
  })
