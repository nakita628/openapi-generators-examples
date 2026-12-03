import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AppPostUsersBodySchema,
  AppPutPasswordBodySchema,
  AppPutRoleBodySchema,
  HTTPValidationErrorSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      tags: ['Auth'],
      summary: 'Get all users',
      description:
        '**Access:** Admin role required.\n\nReturns a list of all users with their usernames and roles. Requires admin role. Each user object contains the username and assigned role.',
      operationId: 'get_users_users_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      tags: ['Auth'],
      summary: 'Create new user',
      description:
        '**Access:** Admin role required.\n\nCreates a new user with the specified username, password, and role. Requires admin role. Password must be at least 12 characters long.',
      operationId: 'create_user_users_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(AppPostUsersBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:username',
    describeRoute({
      tags: ['Auth'],
      summary: 'Delete user',
      description:
        '**Access:** Admin role required.\n\nDeletes a user by username. The built-in admin user cannot be deleted. Requires admin role. Returns success message or error if user not found.',
      operationId: 'delete_user_users__username__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/password',
    describeRoute({
      tags: ['Auth'],
      summary: 'Update user password',
      description:
        "**Access:** Any authenticated user.\n\nUpdates a user's password. Users can only change their own password unless they have admin role. Requires the current password to verify identity for non-admin users. Password must be at least 12 characters long. If user changes their own password, a new JWT cookie is automatically issued.",
      operationId: 'update_password_users__username__password_put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AppPutPasswordBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/role',
    describeRoute({
      tags: ['Auth'],
      summary: 'Update user role',
      description:
        "**Access:** Admin role required.\n\nUpdates a user's role. The built-in admin user's role cannot be modified. Requires admin role. Valid roles are defined in the configuration.",
      operationId: 'update_role_users__username__role_put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AppPutRoleBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
