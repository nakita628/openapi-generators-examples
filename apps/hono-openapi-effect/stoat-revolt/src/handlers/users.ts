import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  UserSchema,
  IdSchema,
  FlagResponseSchema,
  DataEditUserSchema,
  DataChangeUsernameSchema,
  UserProfileSchema,
  ChannelSchema,
  MutualResponseSchema,
  DataSendFriendRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/@me',
    describeRoute({
      tags: ['User Information'],
      summary: 'Fetch Self',
      description: 'Retrieve your user information.',
      operationId: 'fetch_self_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target',
    describeRoute({
      tags: ['User Information'],
      summary: 'Fetch User',
      description: "Retrieve a user's information.",
      operationId: 'fetch_user_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:target',
    describeRoute({
      tags: ['User Information'],
      summary: 'Edit User',
      description: 'Edit currently authenticated user.',
      operationId: 'edit_user_edit',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(DataEditUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/flags',
    describeRoute({
      tags: ['User Information'],
      summary: 'Fetch User Flags',
      description: "Retrieve a user's flags.",
      operationId: 'fetch_user_flags_fetch_user_flags',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FlagResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/@me/username',
    describeRoute({
      tags: ['User Information'],
      summary: 'Change Username',
      description: 'Change your username.',
      operationId: 'change_username_change_username',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DataChangeUsernameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/default_avatar',
    describeRoute({
      tags: ['User Information'],
      summary: 'Fetch Default Avatar',
      description: 'This returns a default avatar based on the given id.',
      operationId: 'get_default_avatar_default_avatar',
      responses: {
        '200': {
          description: 'Default Avatar Picture',
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/profile',
    describeRoute({
      tags: ['User Information'],
      summary: 'Fetch User Profile',
      description:
        "Retrieve a user's profile data.\n\nWill fail if you do not have permission to access the other user's profile.",
      operationId: 'fetch_profile_profile',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserProfileSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/dms',
    describeRoute({
      tags: ['Direct Messaging'],
      summary: 'Fetch Direct Message Channels',
      description:
        'This fetches your direct messages, including any DM and group DM conversations.',
      operationId: 'fetch_dms_direct_messages',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema))),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/dm',
    describeRoute({
      tags: ['Direct Messaging'],
      summary: 'Open Direct Message',
      description:
        'Open a DM with another user.\n\nIf the target is oneself, a saved messages channel is returned.',
      operationId: 'open_dm_open_dm',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/mutual',
    describeRoute({
      tags: ['Relationships'],
      summary: 'Fetch Mutual Friends, Servers, Groups and DMs',
      description: 'Retrieve a list of mutual friends, servers, groups and DMs with another user.',
      operationId: 'find_mutual_mutual',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MutualResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:target/friend',
    describeRoute({
      tags: ['Relationships'],
      summary: 'Accept Friend Request',
      description: "Accept another user's friend request.",
      operationId: 'add_friend_add',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:target/friend',
    describeRoute({
      tags: ['Relationships'],
      summary: 'Deny Friend Request / Remove Friend',
      description: "Denies another user's friend request or removes an existing friend.",
      operationId: 'remove_friend_remove',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:target/block',
    describeRoute({
      tags: ['Relationships'],
      summary: 'Block User',
      description: 'Block another user by their id.',
      operationId: 'block_user_block',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:target/block',
    describeRoute({
      tags: ['Relationships'],
      summary: 'Unblock User',
      description: 'Unblock another user by their id.',
      operationId: 'unblock_user_unblock',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/friend',
    describeRoute({
      tags: ['Relationships'],
      summary: 'Send Friend Request',
      description: 'Send a friend request to another user.',
      operationId: 'send_friend_request_send_friend_request',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DataSendFriendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
