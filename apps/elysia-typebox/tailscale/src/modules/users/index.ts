import { Elysia, t } from 'elysia'
import { ErrorSchema, UserSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ Error: ErrorSchema, User: UserSchema })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get a user',
      description: 'Retrieve details about the specified user.\n\nOAuth Scope: `users:read`.\n',
      operationId: 'getUser',
    },
  })
  .post('/users/:userId/role', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserRoleParams,
    body: UsersModel.updateUserRoleBody,
    response: {
      200: t.Void(),
      400: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update user role',
      description:
        "Update the role for the specified user.\n\nLearn more about [user roles](/docs/reference/user-roles).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot update their own user's role.\n",
      operationId: 'updateUserRole',
    },
  })
  .post('/users/:userId/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.approveUserParams,
    response: {
      200: t.Void(),
      400: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Approve a user',
      description:
        "Approve a pending user's access to the tailnet.\nThis is a no-op if user approval has not been enabled for the tailnet, or if the user is already approved.\n\nUser approval can be managed using the [tailnet settings endpoints](#tag/tailnetsettings).\n\nLearn more about [user approval](/docs/features/access-control/user-approval) and [enabling user approval for your network](/docs/features/access-control/user-approval#enable-user-approval-for-your-network).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot approve their own user.\n",
      operationId: 'approveUser',
    },
  })
  .post('/users/:userId/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.suspendUserParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Suspend a user',
      description:
        'Suspends a user from their tailnet. Learn more about [suspending users](/docs/features/sharing/how-to/remove-team-members#suspending-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot suspend their own user.\n',
      operationId: 'suspendUser',
    },
  })
  .post('/users/:userId/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.restoreUserParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Restore a user',
      description:
        "Restores a suspended user's access to their tailnet. Learn more about [restoring users](/docs/features/sharing/how-to/remove-team-members#restoring-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot restore their own user.\n",
      operationId: 'restoreUser',
    },
  })
  .post('/users/:userId/delete', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Delete a user from their tailnet. Learn more about [deleting users](/docs/features/sharing/how-to/remove-team-members#deleting-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot delete their own user.\n',
      operationId: 'deleteUser',
    },
  })
