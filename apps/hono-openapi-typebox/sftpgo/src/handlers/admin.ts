import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PwdChangeSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdminProfileSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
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
    validator('json', toStandardSchemaV1(AdminProfileSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RecoveryCodeSchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TOTPConfigSchema))),
            },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    config_name: Type.Optional(Type.String()),
                    issuer: Type.Optional(Type.String()),
                    secret: Type.Optional(Type.String()),
                    url: Type.Optional(Type.String()),
                    qr_code: Type.Optional(
                      Type.String({ description: 'QR code png encoded as BASE64' }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          config_name: Type.Optional(
            Type.String({ description: 'name of the configuration to use to generate the secret' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          config_name: Type.Optional(
            Type.String({
              description: 'name of the configuration to use to validate the passcode',
            }),
          ),
          passcode: Type.Optional(Type.String({ description: 'passcode to validate' })),
          secret: Type.Optional(
            Type.String({ description: 'secret to use to validate the passcode' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
    validator('json', toStandardSchemaV1(AdminTOTPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
