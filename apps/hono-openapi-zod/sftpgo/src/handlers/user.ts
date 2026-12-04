import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(TokenSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('header', z.object({ 'x-sftpgo-otp': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(UserProfileSchema) } },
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
    validator('json', UserProfileSchema),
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
                z.object({
                  config_name: z.string().exactOptional(),
                  issuer: z.string().exactOptional(),
                  secret: z.string().exactOptional(),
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
    validator('json', UserTOTPConfigSchema),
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
          content: { 'application/json': { schema: resolver(z.array(ShareSchema)) } },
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', ShareSchema),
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
          content: { 'application/json': { schema: resolver(ShareSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
              schema: resolver(ApiResponseSchema),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', ShareSchema),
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
              schema: resolver(ApiResponseSchema),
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
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string(), target: z.string() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string(), target: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(DirEntrySchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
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
      z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string(), target: z.string() })),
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '206': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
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
      z.object({ path: z.string().exactOptional(), mkdir_parents: z.stringbool().exactOptional() }),
    ),
    validator(
      'form',
      z.object({
        filenames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.file())
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string(), target: z.string() })),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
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
      z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-sftpgo-mtime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('query', z.object({ path: z.string() })),
    validator(
      'json',
      z.object({
        modification_time: z
          .int()
          .meta({ description: 'File modification time as unix timestamp in milliseconds' })
          .exactOptional(),
      }),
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
          content: { 'application/zip': { schema: resolver(z.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', z.array(z.string().meta({ description: 'Absolute file or folder path' }))),
    (c) => { throw new Error('Not implemented') },
  )
