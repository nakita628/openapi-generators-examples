import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TOTPConfigSchema,
  RecoveryCodeSchema,
  AdminTOTPConfigSchema,
  AdminProfileSchema,
  PwdChangeSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  ConflictResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const adminHandler = new Hono()
  .put(
    '/admin/changepwd',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Change admin password',
      description: 'Changes the password for the logged in admin',
      operationId: 'change_admin_password',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', PwdChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/profile',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Get admin profile',
      description: 'Returns the profile for the logged in admin',
      operationId: 'get_admin_profile',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(AdminProfileSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/profile',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Update admin profile',
      description: 'Allows to update the profile for the logged in admin',
      operationId: 'update_admin_profile',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', AdminProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/2fa/recoverycodes',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Get recovery codes',
      description:
        'Returns the recovery codes for the logged in admin. Recovery codes can be used if the admin loses access to their second factor auth device. Recovery codes are returned unencrypted',
      operationId: 'get_admin_recovery_codes',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(z.array(RecoveryCodeSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/2fa/recoverycodes',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Generate recovery codes',
      description:
        'Generates new recovery codes for the logged in admin. Generating new recovery codes you automatically invalidate old ones',
      operationId: 'generate_admin_recovery_codes',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/totp/configs',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Get available TOTP configuration',
      description: 'Returns the available TOTP configurations for the logged in admin',
      operationId: 'get_admin_totp_configs',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(z.array(TOTPConfigSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/generate',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Generate a new TOTP secret',
      description:
        'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in admin',
      operationId: 'generate_admin_totp_secret',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  config_name: z.string().exactOptional(),
                  issuer: z.string().exactOptional(),
                  secret: z.string().exactOptional(),
                  url: z.string().exactOptional(),
                  qr_code: z
                    .string()
                    .meta({ description: 'QR code png encoded as BASE64' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to generate the secret' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/validate',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Validate a one time authentication code',
      description:
        'Checks if the given authentication code can be validated using the specified secret and config name',
      operationId: 'validate_admin_totp_secret',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Passcode successfully validated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to validate the passcode' })
          .exactOptional(),
        passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'secret to use to validate the passcode' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/save',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['admins'],
      summary: 'Save a TOTP config',
      description: 'Saves the specified TOTP config for the logged in admin',
      operationId: 'save_admin_totp_config',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'TOTP configuration saved' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', AdminTOTPConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
