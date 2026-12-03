import { Elysia } from 'elysia'
import {
  AppPostUsersBodySchema,
  AppPutPasswordBodySchema,
  AppPutRoleBodySchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AppPostUsersBody: AppPostUsersBodySchema,
    AppPutPasswordBody: AppPutPasswordBodySchema,
    AppPutRoleBody: AppPutRoleBodySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.get_users_users_getResponse200 },
    detail: {
      tags: ['Auth'],
      summary: 'Get all users',
      description:
        '**Access:** Admin role required.\n\nReturns a list of all users with their usernames and roles. Requires admin role. Each user object contains the username and assigned role.',
      operationId: 'get_users_users_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPostUsersBody',
    response: { 200: UsersModel.create_user_users_postResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Auth'],
      summary: 'Create new user',
      description:
        '**Access:** Admin role required.\n\nCreates a new user with the specified username, password, and role. Requires admin role. Password must be at least 12 characters long.',
      operationId: 'create_user_users_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_user_users__username__deleteParams,
    response: {
      200: UsersModel.delete_user_users__username__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Delete user',
      description:
        '**Access:** Admin role required.\n\nDeletes a user by username. The built-in admin user cannot be deleted. Requires admin role. Returns success message or error if user not found.',
      operationId: 'delete_user_users__username__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/users/:username/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.update_password_users__username__password_putParams,
    body: 'AppPutPasswordBody',
    response: {
      200: UsersModel.update_password_users__username__password_putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Update user password',
      description:
        "**Access:** Any authenticated user.\n\nUpdates a user's password. Users can only change their own password unless they have admin role. Requires the current password to verify identity for non-admin users. Password must be at least 12 characters long. If user changes their own password, a new JWT cookie is automatically issued.",
      operationId: 'update_password_users__username__password_put',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .put('/users/:username/role', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.update_role_users__username__role_putParams,
    body: 'AppPutRoleBody',
    response: {
      200: UsersModel.update_role_users__username__role_putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Update user role',
      description:
        "**Access:** Admin role required.\n\nUpdates a user's role. The built-in admin user's role cannot be modified. Requires admin role. Valid roles are defined in the configuration.",
      operationId: 'update_role_users__username__role_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
