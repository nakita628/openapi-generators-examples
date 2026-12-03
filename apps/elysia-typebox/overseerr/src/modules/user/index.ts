import { Elysia, t } from 'elysia'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  NotificationAgentTypesSchema,
  PageInfoSchema,
  UserSchema,
  UserSettingsNotificationsSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    NotificationAgentTypes: NotificationAgentTypesSchema,
    PageInfo: PageInfoSchema,
    User: UserSchema,
    UserSettingsNotifications: UserSettingsNotificationsSchema,
  })
  .get('/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserQuery,
    response: { 200: UserModel.getUserResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get all users',
      description: 'Returns all users in a JSON object.',
      operationId: 'getUser',
    },
  })
  .put('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.putUserBody,
    response: { 200: UserModel.putUserResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Update batch of users',
      description:
        "Update users with given IDs with provided values in request `body.settings`. You cannot update users' Plex tokens through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      operationId: 'putUser',
    },
  })
  .post('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.postUserBody,
    response: { 201: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Create new user',
      description: 'Creates a new user. Requires the `MANAGE_USERS` permission.\n',
      operationId: 'postUser',
    },
  })
  .post('/user/import-from-plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.postUserImportFromPlexBody,
    response: { 201: UserModel.postUserImportFromPlexResponse201 },
    detail: {
      tags: ['users'],
      summary: 'Import all users from Plex',
      description:
        'Fetches and imports users from the Plex server. If a list of Plex IDs is provided in the request body, only the specified users will be imported. Otherwise, all users will be imported.\n\nRequires the `MANAGE_USERS` permission.\n',
      operationId: 'postUserImportFromPlex',
    },
  })
  .post('/user/registerPushSubscription', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.postUserRegisterPushSubscriptionBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Register a web push /user/registerPushSubscription',
      description: 'Registers a web push subscription for the logged-in user',
      operationId: 'postUserRegisterPushSubscription',
    },
  })
  .get('/user/:userId/pushSubscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdPushSubscriptionsParams,
    response: { 200: UserModel.getUserByUserIdPushSubscriptionsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get all web push notification settings for a user',
      description: 'Returns all web push notification settings for a user in a JSON object.\n',
      operationId: 'getUserByUserIdPushSubscriptions',
    },
  })
  .get('/user/:userId/pushSubscription/:endpoint', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdPushSubscriptionByEndpointParams,
    response: { 200: UserModel.getUserByUserIdPushSubscriptionByEndpointResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get web push notification settings for a user',
      description: 'Returns web push notification settings for a user in a JSON object.\n',
      operationId: 'getUserByUserIdPushSubscriptionByEndpoint',
    },
  })
  .delete('/user/:userId/pushSubscription/:endpoint', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserByUserIdPushSubscriptionByEndpointParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete user push subscription by key',
      description: 'Deletes the user push subscription with the provided key.',
      operationId: 'deleteUserByUserIdPushSubscriptionByEndpoint',
    },
  })
  .get('/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdParams,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Get user by ID',
      description:
        'Retrieves user details in a JSON object. Requires the `MANAGE_USERS` permission.\n',
      operationId: 'getUserByUserId',
    },
  })
  .put('/user/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserByUserIdParams,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Update a user by user ID',
      description:
        "Update a user with the provided values. You cannot update a user's Plex token through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      operationId: 'putUserByUserId',
    },
  })
  .delete('/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserByUserIdParams,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      summary: 'Delete user by ID',
      description:
        'Deletes the user with the provided userId. Requires the `MANAGE_USERS` permission.',
      operationId: 'deleteUserByUserId',
    },
  })
  .get('/user/:userId/requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdRequestsParams,
    query: UserModel.getUserByUserIdRequestsQuery,
    response: { 200: UserModel.getUserByUserIdRequestsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get requests for a specific user',
      description: "Retrieves a user's requests in a JSON object.\n",
      operationId: 'getUserByUserIdRequests',
    },
  })
  .get('/user/:userId/quota', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdQuotaParams,
    response: { 200: UserModel.getUserByUserIdQuotaResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get quotas for a specific user',
      description:
        'Returns quota details for a user in a JSON object. Requires `MANAGE_USERS` permission if viewing other users.\n',
      operationId: 'getUserByUserIdQuota',
    },
  })
  .get('/user/:userId/watchlist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdWatchlistParams,
    query: UserModel.getUserByUserIdWatchlistQuery,
    response: { 200: UserModel.getUserByUserIdWatchlistResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get the Plex watchlist for a specific user',
      description: "Retrieves a user's Plex Watchlist in a JSON object.\n",
      operationId: 'getUserByUserIdWatchlist',
    },
  })
  .get('/user/:userId/settings/main', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdSettingsMainParams,
    response: { 200: UserModel.getUserByUserIdSettingsMainResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get general settings for a user',
      description:
        'Returns general settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      operationId: 'getUserByUserIdSettingsMain',
    },
  })
  .post('/user/:userId/settings/main', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.postUserByUserIdSettingsMainParams,
    body: UserModel.postUserByUserIdSettingsMainBody,
    response: { 200: UserModel.postUserByUserIdSettingsMainResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Update general settings for a user',
      description:
        'Updates and returns general settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      operationId: 'postUserByUserIdSettingsMain',
    },
  })
  .get('/user/:userId/settings/password', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdSettingsPasswordParams,
    response: { 200: UserModel.getUserByUserIdSettingsPasswordResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get password page informatiom',
      description:
        'Returns important data for the password page to function correctly. Requires `MANAGE_USERS` permission if viewing other users.',
      operationId: 'getUserByUserIdSettingsPassword',
    },
  })
  .post('/user/:userId/settings/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.postUserByUserIdSettingsPasswordParams,
    body: UserModel.postUserByUserIdSettingsPasswordBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Update password for a user',
      description:
        "Updates a user's password. Requires `MANAGE_USERS` permission if editing other users.",
      operationId: 'postUserByUserIdSettingsPassword',
    },
  })
  .get('/user/:userId/settings/notifications', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdSettingsNotificationsParams,
    response: { 200: 'UserSettingsNotifications' },
    detail: {
      tags: ['users'],
      summary: 'Get notification settings for a user',
      description:
        'Returns notification settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      operationId: 'getUserByUserIdSettingsNotifications',
    },
  })
  .post('/user/:userId/settings/notifications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.postUserByUserIdSettingsNotificationsParams,
    body: 'UserSettingsNotifications',
    response: { 200: 'UserSettingsNotifications' },
    detail: {
      tags: ['users'],
      summary: 'Update notification settings for a user',
      description:
        'Updates and returns notification settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      operationId: 'postUserByUserIdSettingsNotifications',
    },
  })
  .get('/user/:userId/settings/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdSettingsPermissionsParams,
    response: { 200: UserModel.getUserByUserIdSettingsPermissionsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get permission settings for a user',
      description:
        'Returns permission settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      operationId: 'getUserByUserIdSettingsPermissions',
    },
  })
  .post('/user/:userId/settings/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.postUserByUserIdSettingsPermissionsParams,
    body: UserModel.postUserByUserIdSettingsPermissionsBody,
    response: { 200: UserModel.postUserByUserIdSettingsPermissionsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Update permission settings for a user',
      description:
        'Updates and returns permission settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      operationId: 'postUserByUserIdSettingsPermissions',
    },
  })
  .get('/user/:userId/watch_data', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdWatch_dataParams,
    response: { 200: UserModel.getUserByUserIdWatch_dataResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and recently watched media.\n\nRequires the `ADMIN` permission to fetch results for other users.\n',
      operationId: 'getUserByUserIdWatch_data',
    },
  })
