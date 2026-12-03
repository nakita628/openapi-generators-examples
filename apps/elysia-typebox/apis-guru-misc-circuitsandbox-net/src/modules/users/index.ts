import { Elysia, t } from 'elysia'
import {
  LabelSchema,
  PresenceSchema,
  UserSchema,
  UserEmailAddressSchema,
  UserPhoneNumberSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Label: LabelSchema,
    Presence: PresenceSchema,
    User: UserSchema,
    UserEmailAddress: UserEmailAddressSchema,
    UserPhoneNumber: UserPhoneNumberSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.searchUserQuery,
    response: {
      200: UsersModel.searchUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Search for users',
      description: 'Search for users based on an email address or username\nOauthScopes: READ_USER',
      operationId: 'searchUser',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
  .get('/users/labels', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Returns all user labels',
      description:
        'Returns all labels of the user that were defined either explicit or implicit via assignment to conversations.\nOauthScopes: READ_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      operationId: 'getLabel',
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .post('/users/labels', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.addLabelBody,
    response: { 200: 'Label', 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Add a user label',
      description:
        'Add a label to the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      operationId: 'addLabel',
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .delete('/users/labels/:labelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.removeLabelParams,
    response: { 200: 'Label', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Remove a user label',
      description:
        'Remove a label from the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      operationId: 'removeLabel',
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE', 'ORGANIZE_CONVERSATIONS'] }],
    },
  })
  .get('/users/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.searchUsersListQuery,
    response: {
      200: UsersModel.searchUsersListResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Search multiple users.',
      description: 'Search multiple users given by id or email address.\nOauthScopes: READ_USER',
      operationId: 'searchUsersList',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
  .get('/users/presence', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getPresenceQuery,
    response: {
      200: UsersModel.getPresenceResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets the presence status',
      description:
        'Gets the presence status of the users whose IDs or email addresses are given.\nOauthScopes: READ_USER',
      operationId: 'getPresence',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
  .put('/users/presence', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.setUserPresenceBody,
    response: { 200: 'Presence', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates the presence status',
      description:
        'Updates the presence status of the authenticated user.\nOauthScopes: WRITE_USER_PROFILE, MANAGE_PRESENCE',
      operationId: 'setUserPresence',
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE', 'MANAGE_PRESENCE'] }],
    },
  })
  .get('/users/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Gets the authenticated user's profile information",
      description:
        "Gets the authenticated user's profile information.\nOauthScopes: READ_USER_PROFILE",
      operationId: 'getProfile',
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
    },
  })
  .put('/users/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.updateProfileBody,
    response: { 200: 'User', 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Conversations'],
      summary: 'Updates the user profile',
      description:
        'Updates the user profile of the authenticated user\nOauthScopes: WRITE_USER_PROFILE',
      operationId: 'updateProfile',
      security: [{ oauth: ['ALL', 'WRITE_USER_PROFILE'] }],
    },
  })
  .get('/users/supportinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Gets the support information',
      description:
        'Gets the support information for the tenant of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'getSupportInfo',
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
    },
  })
  .get('/users/:emailAddress/getUserByEmail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserByEmailAddressParams,
    query: UsersModel.getUserByEmailAddressQuery,
    response: { 200: 'User', 401: t.Void(), 404: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user by email',
      description: 'Get user by first or secondary email address\nOauthScopes: READ_USER_PROFILE',
      operationId: 'getUserByEmailAddress',
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
    },
  })
  .get('/users/:emailAddress', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserByIdParams,
    response: {
      200: 'User',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: "Gets the user's profile information",
      description:
        'Gets the profile information of the user with the given ID.\nOauthScopes: READ_USER',
      operationId: 'getUserById',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
  .get('/users/:emailAddress/presence', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserPresenceParams,
    response: {
      200: 'Presence',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets the presence status',
      description:
        'Gets the presence status of the users whose ID or email address is given.\nOauthScopes: READ_USER',
      operationId: 'getUserPresence',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
