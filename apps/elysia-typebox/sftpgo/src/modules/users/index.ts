import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  AzureBlobFsConfigSchema,
  BandwidthLimitSchema,
  BaseTOTPConfigSchema,
  BaseUserFiltersSchema,
  BaseVirtualFolderSchema,
  CryptFsConfigSchema,
  FilesystemConfigSchema,
  FsProvidersSchema,
  GCSConfigSchema,
  GroupMappingSchema,
  HTTPFsConfigSchema,
  HooksFilterSchema,
  LoginMethodsSchema,
  MFAProtocolsSchema,
  OSFsConfigSchema,
  PatternsFilterSchema,
  PermissionSchema,
  RecoveryCodeSchema,
  S3ConfigSchema,
  SFTPFsConfigSchema,
  SecretSchema,
  SupportedProtocolsSchema,
  TimePeriodSchema,
  UserSchema,
  UserFiltersSchema,
  UserTOTPConfigSchema,
  UserTypeSchema,
  VirtualFolderSchema,
  WebClientOptionsSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    AzureBlobFsConfig: AzureBlobFsConfigSchema,
    BandwidthLimit: BandwidthLimitSchema,
    BaseTOTPConfig: BaseTOTPConfigSchema,
    BaseUserFilters: BaseUserFiltersSchema,
    BaseVirtualFolder: BaseVirtualFolderSchema,
    CryptFsConfig: CryptFsConfigSchema,
    FilesystemConfig: FilesystemConfigSchema,
    FsProviders: FsProvidersSchema,
    GCSConfig: GCSConfigSchema,
    GroupMapping: GroupMappingSchema,
    HTTPFsConfig: HTTPFsConfigSchema,
    HooksFilter: HooksFilterSchema,
    LoginMethods: LoginMethodsSchema,
    MFAProtocols: MFAProtocolsSchema,
    OSFsConfig: OSFsConfigSchema,
    PatternsFilter: PatternsFilterSchema,
    Permission: PermissionSchema,
    RecoveryCode: RecoveryCodeSchema,
    S3Config: S3ConfigSchema,
    SFTPFsConfig: SFTPFsConfigSchema,
    Secret: SecretSchema,
    SupportedProtocols: SupportedProtocolsSchema,
    TimePeriod: TimePeriodSchema,
    User: UserSchema,
    UserFilters: UserFiltersSchema,
    UserTOTPConfig: UserTOTPConfigSchema,
    UserType: UserTypeSchema,
    VirtualFolder: VirtualFolderSchema,
    WebClientOptions: WebClientOptionsSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_usersQuery,
    response: {
      200: UsersModel.get_usersResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Get users',
      description:
        'Returns an array with one or more users. For security reasons hashed passwords are omitted in the response',
      operationId: 'get_users',
    },
  })
  .post('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.add_userQuery,
    body: 'User',
    response: {
      201: 'User',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Add user',
      description:
        'Adds a new user.Recovery codes and TOTP configuration cannot be set using this API: each user must use the specific APIs',
      operationId: 'add_user',
    },
  })
  .get('/users/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_user_by_usernameParams,
    query: UsersModel.get_user_by_usernameQuery,
    response: {
      200: 'User',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Find users by username',
      description:
        'Returns the user with the given username if it exists. For security reasons the hashed password is omitted in the response',
      operationId: 'get_user_by_username',
    },
  })
  .put('/users/:username', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.update_userParams,
    query: UsersModel.update_userQuery,
    body: 'User',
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
      tags: ['users'],
      summary: 'Update user',
      description:
        'Updates an existing user and optionally disconnects it, if connected, to apply the new settings. The current password will be preserved if the password field is omitted in the request body. Recovery codes and TOTP configuration cannot be set/updated using this API: each user must use the specific APIs',
      operationId: 'update_user',
    },
  })
  .delete('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_userParams,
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
      tags: ['users'],
      summary: 'Delete user',
      description: 'Deletes an existing user',
      operationId: 'delete_user',
    },
  })
  .put('/users/:username/2fa/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.disable_user_2faParams,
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
      tags: ['users'],
      summary: 'Disable second factor authentication',
      description:
        'Disables second factor authentication for the given user. This API must be used if the user loses access to their second factor auth device and has no recovery codes',
      operationId: 'disable_user_2fa',
    },
  })
  .post('/users/:username/forgot-password', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.user_forgot_passwordParams,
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
      tags: ['users'],
      summary: 'Send a password reset code by email',
      description:
        'You must configure an SMTP server. SFTPGo will send a code via email to reset the password if the specified user exists, has a valid email address and does not have the "reset-password-disabled" restriction. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing users',
      operationId: 'user_forgot_password',
    },
  })
  .post('/users/:username/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.user_reset_passwordParams,
    body: UsersModel.user_reset_passwordBody,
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
      tags: ['users'],
      summary: 'Reset the password',
      description: 'Set a new password using the code received via email',
      operationId: 'user_reset_password',
    },
  })
