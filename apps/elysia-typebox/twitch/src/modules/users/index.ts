import { Elysia, t } from 'elysia'
import {
  GetUserActiveExtensionsResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUsersResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
  UpdateUserResponseSchema,
  UserSchema,
  UserBlockListSchema,
  UserExtensionSchema,
  UserExtensionComponentSchema,
  UserExtensionComponentUpdateSchema,
  UserExtensionOverlaySchema,
  UserExtensionOverlayUpdateSchema,
  UserExtensionPanelSchema,
  UserExtensionPanelUpdateSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    GetUserActiveExtensionsResponse: GetUserActiveExtensionsResponseSchema,
    GetUserBlockListResponse: GetUserBlockListResponseSchema,
    GetUserExtensionsResponse: GetUserExtensionsResponseSchema,
    GetUsersResponse: GetUsersResponseSchema,
    UpdateUserExtensionsBody: UpdateUserExtensionsBodySchema,
    UpdateUserExtensionsResponse: UpdateUserExtensionsResponseSchema,
    UpdateUserResponse: UpdateUserResponseSchema,
    User: UserSchema,
    UserBlockList: UserBlockListSchema,
    UserExtension: UserExtensionSchema,
    UserExtensionComponent: UserExtensionComponentSchema,
    UserExtensionComponentUpdate: UserExtensionComponentUpdateSchema,
    UserExtensionOverlay: UserExtensionOverlaySchema,
    UserExtensionOverlayUpdate: UserExtensionOverlayUpdateSchema,
    UserExtensionPanel: UserExtensionPanelSchema,
    UserExtensionPanelUpdate: UserExtensionPanelUpdateSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: 'GetUsersResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Gets information about one or more users.',
      description:
        'Gets information about one or more users.  \n  \nYou may look up users using their user ID, login name, or both but the sum total of the number of users you may look up is 100\\. For example, you may specify 50 IDs and 50 names or 100 IDs or names, but you cannot specify 100 IDs and 100 names.  \n  \nIf you don’t specify IDs or login names, the request returns information about the user in the access token if you specify a user access token.  \n  \nTo include the user’s verified email address in the response, you must use a user access token that includes the **user:read:email** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-users',
      security: [{ twitch_auth: [] }],
    },
  })
  .put('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.updateUserQuery,
    response: { 200: 'UpdateUserResponse', 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates the user’s information.',
      description:
        'Updates the specified user’s information. The user ID in the OAuth token identifies the user whose information you want to update.\n\nTo include the user’s verified email address in the response, the user access token must also include the **user:read:email** scope.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit** scope.',
      operationId: 'update-user',
      security: [{ twitch_auth: ['user:edit'] }],
    },
  })
  .get('/users/blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUserBlockListQuery,
    response: { 200: 'GetUserBlockListResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Gets the list of users that the broadcaster has blocked.',
      description:
        'Gets the list of users that the broadcaster has blocked. [Read More](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:blocked\\_users** scope.',
      operationId: 'get-user-block-list',
      security: [{ twitch_auth: ['user:read:blocked_users'] }],
    },
  })
  .put('/users/blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.blockUserQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Blocks the specified user from interacting with or having contact with the broadcaster.',
      description:
        'Blocks the specified user from interacting with or having contact with the broadcaster. The user ID in the OAuth token identifies the broadcaster who is blocking the user.\n\nTo learn more about blocking users, see [Block Other Users on Twitch](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
      operationId: 'block-user',
      security: [{ twitch_auth: ['user:manage:blocked_users'] }],
    },
  })
  .delete('/users/blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.unblockUserQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Removes the user from the broadcaster’s list of blocked users.',
      description:
        'Removes the user from the broadcaster’s list of blocked users. The user ID in the OAuth token identifies the broadcaster who’s removing the block.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
      operationId: 'unblock-user',
      security: [{ twitch_auth: ['user:manage:blocked_users'] }],
    },
  })
  .get('/users/extensions/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetUserExtensionsResponse', 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Gets a list of all extensions (both active and inactive) that the broadcaster has installed.',
      description:
        'Gets a list of all extensions (both active and inactive) that the broadcaster has installed. The user ID in the access token identifies the broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **user:edit:broadcast** scope. To include inactive extensions, you must include the **user:edit:broadcast** scope.',
      operationId: 'get-user-extensions',
      security: [{ twitch_auth: ['user:read:broadcast', 'user:edit:broadcast'] }],
    },
  })
  .get('/users/extensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUserActiveExtensionsQuery,
    response: { 200: 'GetUserActiveExtensionsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Gets the active extensions that the broadcaster has installed for each configuration.',
      description:
        'Gets the active extensions that the broadcaster has installed for each configuration.\n\nNOTE: To include extensions that you have under development, you must specify a user access token that includes the **user:read:broadcast** or **user:edit:broadcast** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-user-active-extensions',
      security: [{ twitch_auth: [] }],
    },
  })
  .put('/users/extensions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserExtensionsBody',
    response: { 200: 'UpdateUserExtensionsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Updates an installed extension’s information.',
      description:
        'Updates an installed extension’s information. You can update the extension’s activation state, ID, and version number. The user ID in the access token identifies the broadcaster whose extensions you’re updating.\n\nNOTE: If you try to activate an extension under multiple extension types, the last write wins (and there is no guarantee of write order).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit:broadcast** scope.',
      operationId: 'update-user-extensions',
      security: [{ twitch_auth: ['user:edit:broadcast'] }],
    },
  })
