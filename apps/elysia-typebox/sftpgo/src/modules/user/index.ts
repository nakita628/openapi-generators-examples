import { Elysia, t } from 'elysia'
import {
  ApiResponseSchema,
  BaseTOTPConfigSchema,
  DirEntrySchema,
  MFAProtocolsSchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  SecretSchema,
  ShareSchema,
  ShareScopeSchema,
  TOTPConfigSchema,
  TOTPHMacAlgoSchema,
  TokenSchema,
  UserProfileSchema,
  UserTOTPConfigSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    BaseTOTPConfig: BaseTOTPConfigSchema,
    DirEntry: DirEntrySchema,
    MFAProtocols: MFAProtocolsSchema,
    PwdChange: PwdChangeSchema,
    RecoveryCode: RecoveryCodeSchema,
    Secret: SecretSchema,
    Share: ShareSchema,
    ShareScope: ShareScopeSchema,
    TOTPConfig: TOTPConfigSchema,
    TOTPHMacAlgo: TOTPHMacAlgoSchema,
    Token: TokenSchema,
    UserProfile: UserProfileSchema,
    UserTOTPConfig: UserTOTPConfigSchema,
  })
  .get('/user/token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.get_user_tokenHeaders,
    response: {
      200: 'Token',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['token'],
      summary: 'Get a new user access token',
      description: 'Returns an access token and its expiration',
      operationId: 'get_user_token',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/user/logout', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['token'],
      summary: 'Invalidate a user access token',
      description: 'Allows to invalidate a client token before its expiration',
      operationId: 'client_logout',
      security: [{ BearerAuth: [] }],
    },
  })
  .put('/user/changepwd', ({ body }) => { throw new Error('Not implemented') }, {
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
      tags: ['user APIs'],
      summary: 'Change user password',
      description: 'Changes the password for the logged in user',
      operationId: 'change_user_password',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/user/profile', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'UserProfile',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Get user profile',
      description: 'Returns the profile for the logged in user',
      operationId: 'get_user_profile',
      security: [{ BearerAuth: [] }],
    },
  })
  .put('/user/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserProfile',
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
      tags: ['user APIs'],
      summary: 'Update user profile',
      description: 'Allows to update the profile for the logged in user',
      operationId: 'update_user_profile',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/user/2fa/recoverycodes', () => { throw new Error('Not implemented') }, {
    response: {
      200: UserModel.get_user_recovery_codesResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Get recovery codes',
      description:
        'Returns the recovery codes for the logged in user. Recovery codes can be used if the user loses access to their second factor auth device. Recovery codes are returned unencrypted',
      operationId: 'get_user_recovery_codes',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/user/2fa/recoverycodes', () => { throw new Error('Not implemented') }, {
    response: {
      200: UserModel.generate_user_recovery_codesResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Generate recovery codes',
      description:
        'Generates new recovery codes for the logged in user. Generating new recovery codes you automatically invalidate old ones',
      operationId: 'generate_user_recovery_codes',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/user/totp/configs', () => { throw new Error('Not implemented') }, {
    response: {
      200: UserModel.get_user_totp_configsResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Get available TOTP configuration',
      description: 'Returns the available TOTP configurations for the logged in user',
      operationId: 'get_user_totp_configs',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/user/totp/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.generate_user_totp_secretBody,
    response: {
      200: UserModel.generate_user_totp_secretResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Generate a new TOTP secret',
      description:
        'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in user',
      operationId: 'generate_user_totp_secret',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/user/totp/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.validate_user_totp_secretBody,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Validate a one time authentication code',
      description:
        'Checks if the given authentication code can be validated using the specified secret and config name',
      operationId: 'validate_user_totp_secret',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/user/totp/save', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserTOTPConfig',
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
      tags: ['user APIs'],
      summary: 'Save a TOTP config',
      description: 'Saves the specified TOTP config for the logged in user',
      operationId: 'save_user_totp_config',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/user/shares', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.get_user_sharesQuery,
    response: {
      200: UserModel.get_user_sharesResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'List user shares',
      description: 'Returns the share for the logged in user',
      operationId: 'get_user_shares',
    },
  })
  .post('/user/shares', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Share',
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Add a share',
      description: 'Adds a new share. The share id will be auto-generated',
      operationId: 'add_share',
    },
  })
  .get('/user/shares/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.get_user_share_by_idParams,
    response: {
      200: 'Share',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Get share by id',
      description: 'Returns a share by id for the logged in user',
      operationId: 'get_user_share_by_id',
    },
  })
  .put('/user/shares/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.update_user_shareParams,
    body: 'Share',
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
      tags: ['user APIs'],
      summary: 'Update share',
      description: 'Updates an existing share belonging to the logged in user',
      operationId: 'update_user_share',
    },
  })
  .delete('/user/shares/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.delete_user_shareParams,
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
      tags: ['user APIs'],
      summary: 'Delete share',
      description: 'Deletes an existing share belonging to the logged in user',
      operationId: 'delete_user_share',
    },
  })
  .post('/user/file-actions/copy', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.postUserFileActionsCopyQuery,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Copy a file or a directory',
      operationId: 'postUserFileActionsCopy',
    },
  })
  .post('/user/file-actions/move', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.postUserFileActionsMoveQuery,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Move (rename) a file or a directory',
      operationId: 'postUserFileActionsMove',
    },
  })
  .get('/user/dirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.get_user_dir_contentsQuery,
    response: {
      200: UserModel.get_user_dir_contentsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Read directory contents',
      description: 'Returns the contents of the specified directory for the logged in user',
      operationId: 'get_user_dir_contents',
    },
  })
  .post('/user/dirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.create_user_dirQuery,
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Create a directory',
      description: 'Create a directory for the logged in user',
      operationId: 'create_user_dir',
    },
  })
  .delete('/user/dirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.delete_user_dirQuery,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Delete a directory',
      description: 'Delete a directory and any children it contains for the logged in user',
      operationId: 'delete_user_dir',
    },
  })
  .patch('/user/dirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.rename_user_dirQuery,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Rename a directory. Deprecated, use "file-actions/move"',
      description:
        'Rename a directory for the logged in user. The rename is allowed for empty directory or for non empty local directories, with no virtual folders inside',
      operationId: 'rename_user_dir',
    },
  })
  .get('/user/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.download_user_fileQuery,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Download a single file',
      description: 'Returns the file contents as response body',
      operationId: 'download_user_file',
    },
  })
  .post('/user/files', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UserModel.create_user_filesQuery,
    body: UserModel.create_user_filesBody,
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      413: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Upload files',
      description: 'Upload one or more files for the logged in user',
      operationId: 'create_user_files',
    },
  })
  .delete('/user/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.delete_user_fileQuery,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Delete a file',
      description: 'Delete a file for the logged in user.',
      operationId: 'delete_user_file',
    },
  })
  .patch('/user/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.rename_user_fileQuery,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Rename a file',
      description: 'Rename a file for the logged in user. Deprecated, use "file-actions/move"',
      operationId: 'rename_user_file',
    },
  })
  .post('/user/files/upload', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UserModel.create_user_fileQuery,
    headers: UserModel.create_user_fileHeaders,
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      413: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Upload a single file',
      description:
        'Upload a single file for the logged in user to an existing directory. This API does not use multipart/form-data and so no temporary files are created server side but only a single file can be uploaded as POST body',
      operationId: 'create_user_file',
    },
  })
  .patch('/user/files/metadata', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UserModel.setprops_user_fileQuery,
    body: UserModel.setprops_user_fileBody,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      413: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Set metadata for a file/directory',
      description: 'Set supported metadata attributes for the specified file or directory',
      operationId: 'setprops_user_file',
    },
  })
  .post('/user/streamzip', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.streamzipBody,
    response: {
      200: t.Void(),
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['user APIs'],
      summary: 'Download multiple files and folders as a single zip file',
      description:
        'A zip file, containing the specified files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip',
      operationId: 'streamzip',
    },
  })
