import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountAttributesSchema,
  BrandingSettingsSchema,
  EmptyResponseSchema,
  PlanDetailsSchema,
  QuotaSchema,
  ResourceSchema,
  ResourceAttributesSchema,
  UserSchema,
  UserAttributesSchema,
  UserCollectionResponseSchema,
  UserPermissionsSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Account: AccountSchema,
    AccountAttributes: AccountAttributesSchema,
    BrandingSettings: BrandingSettingsSchema,
    EmptyResponse: EmptyResponseSchema,
    PlanDetails: PlanDetailsSchema,
    Quota: QuotaSchema,
    Resource: ResourceSchema,
    ResourceAttributes: ResourceAttributesSchema,
    User: UserSchema,
    UserAttributes: UserAttributesSchema,
    UserCollectionResponse: UserCollectionResponseSchema,
    UserPermissions: UserPermissionsSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.listUsersQuery,
    headers: UsersModel.listUsersHeaders,
    response: { 200: 'UserCollectionResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Get a list of users',
      description:
        'Get a list of the users in your account. There are three main types of searches you can do with this method:\n\n1. Search for a user by username. If you provide the `username` parameter in your call, then only the user who exactly matches that username will be in the list of matches. Any other parameters are ignored.\n1. Search for a user by individual filter fields (`nickname`,`email`,`role`,`status`,`homeDir`). Users in the list will be ones who match all of the filters you choose to search by. For example, you could look for users with the "admin" `role` AND `email` addresses ending in "*@acme.com". \n1. Search for a user by search string. If you provide the `search` parameter, users whose nickname OR email OR role OR homeDir match value your provide.\n\n**Notes:**\n\n- You must be an [admin-level user](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.\n- The homeDir is the full path to the user\'s home directory, not a resource ID or hash.',
      operationId: 'listUsers',
    },
  })
  .post('/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.addUserHeaders,
    body: UsersModel.addUserBody,
    response: { 201: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Create a user',
      description:
        'Adds a new user to the account. The user may be configured as an admin or standard user, and (if a standard user) may be assigned a restricted [home directory](/docs/account/04-users/00-introduction#setting-the-user-s-home-directory) and restricted [permissions](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions). \n\n**Notes:**\n\n- You must be an [admin-level user](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.',
      operationId: 'addUser',
    },
  })
  .get('/users/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserByIdParams,
    query: UsersModel.getUserByIdQuery,
    headers: UsersModel.getUserByIdHeaders,
    response: { 200: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Get info for a user',
      description:
        'Get the details for a specific user. You can use the `include` parameter to also get the details of related records, such as the account or the home directory.\n\n**Notes:**\n\n- You must have [admin or master](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) access to use this.',
      operationId: 'getUserById',
    },
  })
  .delete('/users/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserParams,
    headers: UsersModel.deleteUserHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        "Delete a user from the account. Deleting a user does **NOT** delete any files from the account; it merely removes a user's access. Aternatively, locking a user via the [PATCH /users/{id}](#operation/updateUser) will keep the user in your account, but make it unable to log in. \n\nResources and shares owned by the deleted user will be owned by the master user after the deletion.\n\n**Notes:**\n \n- You must have [admin-level access](/docs/account/04-users/01-admin-users) to delete a user.\n- The primary owner of the account cannot be deleted.\n",
      operationId: 'deleteUser',
    },
  })
  .patch('/users/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    headers: UsersModel.updateUserHeaders,
    body: UsersModel.updateUserBody,
    response: { 200: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Updates the settings for the user. Note that the unique key for this API call is our internal ID, and _not_ the username, as the username can be changed.\n\nIn the request body, you should only send the parameters for values that you wish to change for the user.\n\n**Notes:**\n\n- You must have [admin or master](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) access to edit other users. If you have user-level access, you can only update your own user settings.\n- You cannot edit a master user with this method.',
      operationId: 'updateUser',
    },
  })
