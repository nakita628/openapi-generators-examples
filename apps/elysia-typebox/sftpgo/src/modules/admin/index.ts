import { Elysia } from 'elysia'
import {
  AdminProfileSchema,
  AdminTOTPConfigSchema,
  ApiResponseSchema,
  BaseTOTPConfigSchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  SecretSchema,
  TOTPConfigSchema,
  TOTPHMacAlgoSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminProfile: AdminProfileSchema,
    AdminTOTPConfig: AdminTOTPConfigSchema,
    ApiResponse: ApiResponseSchema,
    BaseTOTPConfig: BaseTOTPConfigSchema,
    PwdChange: PwdChangeSchema,
    RecoveryCode: RecoveryCodeSchema,
    Secret: SecretSchema,
    TOTPConfig: TOTPConfigSchema,
    TOTPHMacAlgo: TOTPHMacAlgoSchema,
  })
  .put('/admin/changepwd', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PwdChange',
    response: {
      200: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Change admin password',
      description: 'Changes the password for the logged in admin',
      operationId: 'change_admin_password',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/admin/profile', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminProfile',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Get admin profile',
      description: 'Returns the profile for the logged in admin',
      operationId: 'get_admin_profile',
      security: [{ BearerAuth: [] }],
    },
  })
  .put('/admin/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminProfile',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Update admin profile',
      description: 'Allows to update the profile for the logged in admin',
      operationId: 'update_admin_profile',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/admin/2fa/recoverycodes', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.get_admin_recovery_codesResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Get recovery codes',
      description:
        'Returns the recovery codes for the logged in admin. Recovery codes can be used if the admin loses access to their second factor auth device. Recovery codes are returned unencrypted',
      operationId: 'get_admin_recovery_codes',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/admin/2fa/recoverycodes', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.generate_admin_recovery_codesResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Generate recovery codes',
      description:
        'Generates new recovery codes for the logged in admin. Generating new recovery codes you automatically invalidate old ones',
      operationId: 'generate_admin_recovery_codes',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/admin/totp/configs', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.get_admin_totp_configsResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Get available TOTP configuration',
      description: 'Returns the available TOTP configurations for the logged in admin',
      operationId: 'get_admin_totp_configs',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/admin/totp/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.generate_admin_totp_secretBody,
    response: {
      200: AdminModel.generate_admin_totp_secretResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Generate a new TOTP secret',
      description:
        'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in admin',
      operationId: 'generate_admin_totp_secret',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/admin/totp/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.validate_admin_totp_secretBody,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Validate a one time authentication code',
      description:
        'Checks if the given authentication code can be validated using the specified secret and config name',
      operationId: 'validate_admin_totp_secret',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/admin/totp/save', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminTOTPConfig',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['admins'],
      summary: 'Save a TOTP config',
      description: 'Saves the specified TOTP config for the logged in admin',
      operationId: 'save_admin_totp_config',
      security: [{ BearerAuth: [] }],
    },
  })
