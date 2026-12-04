import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TOTPConfigSchema,
  RecoveryCodeSchema,
  UserTOTPConfigSchema,
  UserProfileSchema,
  ShareSchema,
  PwdChangeSchema,
  DirEntrySchema,
  ApiResponseSchema,
  TokenSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ConflictResponse,
  RequestEntityTooLargeResponse,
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

export const userHandler = new Hono()
  .get(
    '/user/token',
    describeRoute({
      security: [{ BasicAuth: [] }],
      tags: ['token'],
      summary: 'Get a new user access token',
      description: 'Returns an access token and its expiration',
      operationId: 'get_user_token',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-sftpgo-otp': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/logout',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['token'],
      summary: 'Invalidate a user access token',
      description: 'Allows to invalidate a client token before its expiration',
      operationId: 'client_logout',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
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
    '/user/changepwd',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Change user password',
      description: 'Changes the password for the logged in user',
      operationId: 'change_user_password',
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
    '/user/profile',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Get user profile',
      description: 'Returns the profile for the logged in user',
      operationId: 'get_user_profile',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserProfileSchema)) },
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
    '/user/profile',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Update user profile',
      description: 'Allows to update the profile for the logged in user',
      operationId: 'update_user_profile',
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
    validator('json', toStandardSchemaV1(UserProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/2fa/recoverycodes',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Get recovery codes',
      description:
        'Returns the recovery codes for the logged in user. Recovery codes can be used if the user loses access to their second factor auth device. Recovery codes are returned unencrypted',
      operationId: 'get_user_recovery_codes',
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
    '/user/2fa/recoverycodes',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Generate recovery codes',
      description:
        'Generates new recovery codes for the logged in user. Generating new recovery codes you automatically invalidate old ones',
      operationId: 'generate_user_recovery_codes',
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
    '/user/totp/configs',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Get available TOTP configuration',
      description: 'Returns the available TOTP configurations for the logged in user',
      operationId: 'get_user_totp_configs',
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
    '/user/totp/generate',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Generate a new TOTP secret',
      description:
        'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in user',
      operationId: 'generate_user_totp_secret',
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
    '/user/totp/validate',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Validate a one time authentication code',
      description:
        'Checks if the given authentication code can be validated using the specified secret and config name',
      operationId: 'validate_user_totp_secret',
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
    '/user/totp/save',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['user APIs'],
      summary: 'Save a TOTP config',
      description: 'Saves the specified TOTP config for the logged in user',
      operationId: 'save_user_totp_config',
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
    validator('json', toStandardSchemaV1(UserTOTPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/shares',
    describeRoute({
      tags: ['user APIs'],
      summary: 'List user shares',
      description: 'Returns the share for the logged in user',
      operationId: 'get_user_shares',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ShareSchema))) },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/shares',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Add a share',
      operationId: 'add_share',
      description: 'Adds a new share. The share id will be auto-generated',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            'X-Object-ID': {
              schema: { type: 'string' },
              description: 'ID for the new created share',
            },
            Location: {
              schema: { type: 'string' },
              description: 'URI to retrieve the details for the new created share',
            },
          },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ShareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/shares/:id',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Get share by id',
      description: 'Returns a share by id for the logged in user',
      operationId: 'get_user_share_by_id',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShareSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/shares/:id',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Update share',
      description: 'Updates an existing share belonging to the logged in user',
      operationId: 'update_user_share',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Share updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ShareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/shares/:id',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Delete share',
      description: 'Deletes an existing share belonging to the logged in user',
      operationId: 'delete_user_share',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Share deleted' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/copy',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Copy a file or a directory',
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
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ path: Type.String(), target: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/move',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Move (rename) a file or a directory',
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
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ path: Type.String(), target: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/dirs',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Read directory contents',
      description: 'Returns the contents of the specified directory for the logged in user',
      operationId: 'get_user_dir_contents',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DirEntrySchema))),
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
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/dirs',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Create a directory',
      description: 'Create a directory for the logged in user',
      operationId: 'create_user_dir',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String(),
          mkdir_parents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/dirs',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Delete a directory',
      description: 'Delete a directory and any children it contains for the logged in user',
      operationId: 'delete_user_dir',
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
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/dirs',
    describeRoute({
      tags: ['user APIs'],
      deprecated: true,
      summary: 'Rename a directory. Deprecated, use "file-actions/move"',
      description:
        'Rename a directory for the logged in user. The rename is allowed for empty directory or for non empty local directories, with no virtual folders inside',
      operationId: 'rename_user_dir',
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
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ path: Type.String(), target: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/files',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Download a single file',
      description: 'Returns the file contents as response body',
      operationId: 'download_user_file',
      responses: {
        '200': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '206': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Upload files',
      description: 'Upload one or more files for the logged in user',
      operationId: 'create_user_files',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.String()),
          mkdir_parents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          filenames: Type.Optional(Type.Array(Type.String(), { minItems: 1, uniqueItems: true })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/files',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Delete a file',
      description: 'Delete a file for the logged in user.',
      operationId: 'delete_user_file',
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
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files',
    describeRoute({
      tags: ['user APIs'],
      deprecated: true,
      summary: 'Rename a file',
      description: 'Rename a file for the logged in user. Deprecated, use "file-actions/move"',
      operationId: 'rename_user_file',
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
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ path: Type.String(), target: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files/upload',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Upload a single file',
      description:
        'Upload a single file for the logged in user to an existing directory. This API does not use multipart/form-data and so no temporary files are created server side but only a single file can be uploaded as POST body',
      operationId: 'create_user_file',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String(),
          mkdir_parents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-sftpgo-mtime': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files/metadata',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Set metadata for a file/directory',
      description: 'Set supported metadata attributes for the specified file or directory',
      operationId: 'setprops_user_file',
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
        '413': RequestEntityTooLargeResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          modification_time: Type.Optional(
            Type.Integer({
              description: 'File modification time as unix timestamp in milliseconds',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/streamzip',
    describeRoute({
      tags: ['user APIs'],
      summary: 'Download multiple files and folders as a single zip file',
      description:
        'A zip file, containing the specified files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip',
      operationId: 'streamzip',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
      toStandardSchemaV1(Type.Array(Type.String({ description: 'Absolute file or folder path' }))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
