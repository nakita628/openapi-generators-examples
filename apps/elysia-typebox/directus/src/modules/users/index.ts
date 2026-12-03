import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: {
      200: UsersModel.getUsersResponse200,
      401: UsersModel.getUsersResponse401,
      404: UsersModel.getUsersResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'List Users',
      description: 'List the users.',
      operationId: 'getUsers',
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Users',
    response: {
      200: UsersModel.createUserResponse200,
      401: UsersModel.createUserResponse401,
      404: UsersModel.createUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a User',
      description: 'Create a new user.',
      operationId: 'createUser',
    },
  })
  .delete('/users', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: UsersModel.deleteUsersResponse401 },
    detail: {
      tags: ['Users'],
      summary: 'Delete Multiple Users',
      description: 'Delete multiple existing users.',
      operationId: 'deleteUsers',
    },
  })
  .patch('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.updateUsersQuery,
    body: UsersModel.updateUsersBody,
    response: { 200: UsersModel.updateUsersResponse200, 401: UsersModel.updateUsersResponse401 },
    detail: {
      tags: ['Users'],
      summary: 'Update Multiple Users',
      description: 'Update multiple users at the same time.',
      operationId: 'updateUsers',
    },
  })
  .get('/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    query: UsersModel.getUserQuery,
    response: {
      200: UsersModel.getUserResponse200,
      401: UsersModel.getUserResponse401,
      404: UsersModel.getUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a User',
      description: 'Retrieve a single user by unique identifier.',
      operationId: 'getUser',
    },
  })
  .delete('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserParams,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUserResponse401,
      404: UsersModel.deleteUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete an existing user',
      operationId: 'deleteUser',
    },
  })
  .patch('/users/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    query: UsersModel.updateUserQuery,
    body: 'Users',
    response: {
      200: UsersModel.updateUserResponse200,
      401: UsersModel.updateUserResponse401,
      404: UsersModel.updateUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a User',
      description: 'Update an existing user',
      operationId: 'updateUser',
    },
  })
  .post('/users/:id/tfa/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.disableUserTfaParams,
    response: {
      204: t.Void(),
      401: UsersModel.disableUserTfaResponse401,
      403: UsersModel.disableUserTfaResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Disable 2FA for User',
      description: 'Disables two-factor authentication for a specific user. Requires admin access.',
      operationId: 'disableUserTfa',
    },
  })
  .post('/users/invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.inviteBody,
    response: {
      204: t.Void(),
      401: UsersModel.inviteResponse401,
      404: UsersModel.inviteResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Invite User(s)',
      description:
        'Invites one or more users to this project. It creates a user with an invited status, and then sends an email to the user with instructions on how to activate their account.',
      operationId: 'invite',
    },
  })
  .post('/users/invite/accept', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.acceptInviteBody,
    response: {
      204: t.Void(),
      401: UsersModel.acceptInviteResponse401,
      404: UsersModel.acceptInviteResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Accept User Invite',
      description: 'Accepts and enables an invited user using a JWT invitation token.',
      operationId: 'acceptInvite',
    },
  })
  .get('/users/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getMeQuery,
    response: {
      200: UsersModel.getMeResponse200,
      401: UsersModel.getMeResponse401,
      404: UsersModel.getMeResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve Current User',
      description: 'Retrieve the currently authenticated user.',
      operationId: 'getMe',
    },
  })
  .patch('/users/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: UsersModel.updateMeResponse200,
      401: UsersModel.updateMeResponse401,
      404: UsersModel.updateMeResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update Current User',
      description: 'Update the currently authenticated user.',
      operationId: 'updateMe',
    },
  })
  .post('/users/me/tfa/disable', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      401: UsersModel.meTfaDisableResponse401,
      404: UsersModel.meTfaDisableResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Disable 2FA',
      description: 'Disables two-factor authentication for the currently authenticated user.',
      operationId: 'meTfaDisable',
    },
  })
  .post('/users/me/tfa/enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.meTfaEnableBody,
    response: {
      204: t.Void(),
      400: UsersModel.meTfaEnableResponse400,
      401: UsersModel.meTfaEnableResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Enable 2FA',
      description: 'Enables two-factor authentication for the currently authenticated user.',
      operationId: 'meTfaEnable',
    },
  })
  .post('/users/me/tfa/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.meTfaGenerateBody,
    response: {
      200: UsersModel.meTfaGenerateResponse200,
      400: UsersModel.meTfaGenerateResponse400,
      401: UsersModel.meTfaGenerateResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Generate 2FA Secret',
      description: 'Generates a TOTP secret and OTPauth URI for the currently authenticated user.',
      operationId: 'meTfaGenerate',
    },
  })
  .patch('/users/me/track/page', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.updateLastUsedPageMeBody,
    response: {
      204: t.Void(),
      401: UsersModel.updateLastUsedPageMeResponse401,
      404: UsersModel.updateLastUsedPageMeResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update Last Page',
      description:
        'Updates the last used page field of the currently authenticated user. This is used internally to be able to open the Directus admin app from the last page you used.',
      operationId: 'updateLastUsedPageMe',
    },
  })
  .post('/users/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.registerUserBody,
    response: {
      204: t.Void(),
      400: UsersModel.registerUserResponse400,
      403: UsersModel.registerUserResponse403,
      429: UsersModel.registerUserResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Register a New User',
      description: 'Register a new user with the configured self-registration settings.',
      operationId: 'registerUser',
    },
  })
  .get('/users/register/verify-email', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.registerUserVerifyEmailQuery,
    response: {
      302: t.Void(),
      400: UsersModel.registerUserVerifyEmailResponse400,
      403: UsersModel.registerUserVerifyEmailResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Verify Registration Email',
      description:
        'Verifies the email address for a newly registered user via the token from the verification email.',
      operationId: 'registerUserVerifyEmail',
    },
  })
