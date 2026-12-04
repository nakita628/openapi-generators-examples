import { Elysia } from 'elysia'
import {
  AdminSchema,
  AdminFiltersSchema,
  AdminGroupMappingSchema,
  AdminGroupMappingOptionsSchema,
  AdminPermissionsSchema,
  AdminPreferencesSchema,
  AdminTOTPConfigSchema,
  ApiResponseSchema,
  BaseTOTPConfigSchema,
  RecoveryCodeSchema,
  SecretSchema,
} from '../../components/schemas'
import { AdminsModel } from './model'

export const admins = new Elysia()
  .model({
    Admin: AdminSchema,
    AdminFilters: AdminFiltersSchema,
    AdminGroupMapping: AdminGroupMappingSchema,
    AdminGroupMappingOptions: AdminGroupMappingOptionsSchema,
    AdminPermissions: AdminPermissionsSchema,
    AdminPreferences: AdminPreferencesSchema,
    AdminTOTPConfig: AdminTOTPConfigSchema,
    ApiResponse: ApiResponseSchema,
    BaseTOTPConfig: BaseTOTPConfigSchema,
    RecoveryCode: RecoveryCodeSchema,
    Secret: SecretSchema,
  })
  .get('/admins', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminsModel.get_adminsQuery,
    response: {
      200: AdminsModel.get_adminsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Get admins',
      description:
        'Returns an array with one or more admins. For security reasons hashed passwords are omitted in the response',
      operationId: 'get_admins',
    },
  })
  .post('/admins', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Admin',
    response: {
      201: 'Admin',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Add admin',
      description:
        'Adds a new admin. Recovery codes and TOTP configuration cannot be set using this API: each admin must use the specific APIs',
      operationId: 'add_admin',
    },
  })
  .get('/admins/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.get_admin_by_usernameParams,
    response: {
      200: 'Admin',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Find admins by username',
      description:
        'Returns the admin with the given username, if it exists. For security reasons the hashed password is omitted in the response',
      operationId: 'get_admin_by_username',
    },
  })
  .put('/admins/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.update_adminParams,
    body: 'Admin',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Update admin',
      description:
        'Updates an existing admin. Recovery codes and TOTP configuration cannot be set/updated using this API: each admin must use the specific APIs. You are not allowed to update the admin impersonated using an API key',
      operationId: 'update_admin',
    },
  })
  .delete('/admins/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.delete_adminParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Delete admin',
      description: 'Deletes an existing admin',
      operationId: 'delete_admin',
    },
  })
  .put('/admins/:username/2fa/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.disable_admin_2faParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Disable second factor authentication',
      description:
        'Disables second factor authentication for the given admin. This API must be used if the admin loses access to their second factor auth device and has no recovery codes',
      operationId: 'disable_admin_2fa',
    },
  })
  .post('/admins/:username/forgot-password', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.admin_forgot_passwordParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Send a password reset code by email',
      description:
        'You must set up an SMTP server. SFTPGo will send a code via email to reset the password if the specified admin exists and has a valid email address. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing admins',
      operationId: 'admin_forgot_password',
    },
  })
  .post('/admins/:username/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.admin_reset_passwordParams,
    body: AdminsModel.admin_reset_passwordBody,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Reset the password',
      description: 'Set a new password using the code received via email',
      operationId: 'admin_reset_password',
    },
  })
