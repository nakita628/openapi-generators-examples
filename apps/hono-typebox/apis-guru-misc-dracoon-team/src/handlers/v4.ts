import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AuthConfigSchema,
  ChangeGroupMembersRequestSchema,
  ChangeNodeCommentRequestSchema,
  ChangeUserPasswordRequestSchema,
  CompleteS3FileUploadRequestSchema,
  CompleteS3ShareUploadRequestSchema,
  CompleteUploadRequestSchema,
  ConfigOptionListSchema,
  ConfigRoomRequestSchema,
  CopyNodesRequestSchema,
  CreateActiveDirectoryConfigRequestSchema,
  CreateDownloadShareRequestSchema,
  CreateFileUploadRequestSchema,
  CreateFolderRequestSchema,
  CreateGroupRequestSchema,
  CreateKeyPairRequestSchema,
  CreateNodeCommentRequestSchema,
  CreateOAuthClientRequestSchema,
  CreateOpenIdIdpConfigRequestSchema,
  CreateRoomRequestSchema,
  CreateShareUploadChannelRequestSchema,
  CreateUploadShareRequestSchema,
  CreateUserRequestSchema,
  CreateWebhookRequestSchema,
  CustomerAttributesSchema,
  CustomerSettingsRequestSchema,
  DeleteDeletedNodesRequestSchema,
  DeleteDownloadSharesRequestSchema,
  DeleteNodesRequestSchema,
  DeleteUploadSharesRequestSchema,
  DownloadShareLinkEmailSchema,
  EnableCustomerEncryptionRequestSchema,
  EncryptRoomRequestSchema,
  GeneratePresignedUrlsRequestSchema,
  GroupIdsSchema,
  LoginRequestSchema,
  MfaTotpConfirmationRequestSchema,
  MoveNodesRequestSchema,
  NewCustomerRequestSchema,
  NotificationChannelActivationRequestSchema,
  NotificationConfigChangeRequestSchema,
  PendingAssignmentsRequestSchema,
  ProfileAttributesRequestSchema,
  PublicDownloadTokenGenerateRequestSchema,
  RadiusConfigCreateRequestSchema,
  RadiusConfigUpdateRequestSchema,
  RecoverUserNameRequestSchema,
  ResetPasswordRequestSchema,
  ResetPasswordWithTokenRequestSchema,
  RestoreDeletedNodesRequestSchema,
  RoomGroupsAddBatchRequestSchema,
  RoomGroupsDeleteBatchRequestSchema,
  RoomGuestUserAddRequestSchema,
  RoomPoliciesRequestSchema,
  RoomUsersAddBatchRequestSchema,
  RoomUsersDeleteBatchRequestSchema,
  S3ConfigCreateRequestSchema,
  S3ConfigUpdateRequestSchema,
  S3TagCreateRequestSchema,
  S3TagIdsSchema,
  SubscriptionPlanRequestSchema,
  TestActiveDirectoryConfigRequestSchema,
  UpdateActiveDirectoryConfigRequestSchema,
  UpdateClassificationPoliciesConfigSchema,
  UpdateCustomerRequestSchema,
  UpdateDownloadShareRequestSchema,
  UpdateDownloadSharesBulkRequestSchema,
  UpdateEventlogConfigSchema,
  UpdateFavoritesBulkRequestSchema,
  UpdateFileRequestSchema,
  UpdateFilesBulkRequestSchema,
  UpdateFolderRequestSchema,
  UpdateGeneralSettingsSchema,
  UpdateGroupRequestSchema,
  UpdateGuestUsersPoliciesConfigSchema,
  UpdateMfaPoliciesConfigSchema,
  UpdateOAuthClientRequestSchema,
  UpdateOpenIdIdpConfigRequestSchema,
  UpdatePasswordPoliciesConfigSchema,
  UpdateRoomRequestSchema,
  UpdateRoomWebhookRequestSchema,
  UpdateSubscriptionsBulkRequestSchema,
  UpdateSyslogConfigSchema,
  UpdateSystemDefaultsSchema,
  UpdateUploadShareRequestSchema,
  UpdateUploadSharesBulkRequestSchema,
  UpdateUserAccountRequestSchema,
  UpdateUserRequestSchema,
  UpdateWebhookRequestSchema,
  UploadShareLinkEmailSchema,
  UserAttributesSchema,
  UserFileKeyListSchema,
  UserFileKeySetBatchRequestSchema,
  UserIdsSchema,
  UserKeyPairContainerSchema,
  ZipDownloadRequestSchema,
} from '../components'

export const v4Handler = new Hono()
  .post('/v4/auth/login', tbValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/auth/openid/login',
    tbValidator(
      'query',
      Type.Object({
        issuer: Type.String(),
        redirect_uri: Type.String(),
        language: Type.String(),
        test: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/auth/openid/login',
    tbValidator(
      'query',
      Type.Object({
        code: Type.String(),
        id_token: Type.Optional(Type.String()),
        state: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/auth/ping', (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/recover_username', tbValidator('json', RecoverUserNameRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/reset_password', tbValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/auth/reset_password/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/auth/reset_password/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('json', ResetPasswordWithTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/defaults',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/general',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/infrastructure',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/notifications/channels',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/algorithms',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/classifications',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/guest_users',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/passwords',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages/current',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/s3_tags',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/settings',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/config/settings',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', ConfigOptionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/downloads/avatar/:user_id/:uuid',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/downloads/zip/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/downloads/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        generic_mimetype: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        inline: Type.Optional(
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
    tbValidator('header', Type.Object({ range: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/downloads/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        generic_mimetype: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        inline: Type.Optional(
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
    tbValidator('header', Type.Object({ range: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/node_info',
    tbValidator(
      'query',
      Type.Object({
        parent_id: Type.Optional(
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
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/nodes',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/events',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        date_start: Type.Optional(Type.String()),
        date_end: Type.Optional(Type.String()),
        type: Type.Optional(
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
        user_id: Type.Optional(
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
        status: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('2')])),
        user_client: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/operations',
    tbValidator(
      'query',
      Type.Object({
        is_deprecated: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/last_admin_rooms',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/roles',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/rooms',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/users',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups/:group_id/users',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id/users',
    tbValidator(
      'param',
      Type.Object({
        group_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/internal/tenant/subscription_plan',
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/internal/tenant/subscription_plan',
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.String() })),
    tbValidator('json', SubscriptionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes',
    tbValidator(
      'query',
      Type.Object({
        depth_level: Type.Optional(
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
        parent_id: Type.Optional(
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
        room_manager: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', DeleteNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChangeNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/deleted_nodes',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', DeleteDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/deleted_nodes/actions/restore',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RestoreDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/deleted_nodes/:deleted_node_id',
    tbValidator(
      'param',
      Type.Object({
        deleted_node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/favorites',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateFavoritesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateFilesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/keys',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UserFileKeySetBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateFileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/uploads/:upload_id',
    tbValidator('param', Type.Object({ upload_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id',
    tbValidator('param', Type.Object({ upload_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id',
    tbValidator('param', Type.Object({ upload_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-range': Type.Optional(Type.String()),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/files/uploads/:upload_id',
    tbValidator('param', Type.Object({ upload_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id/s3',
    tbValidator('param', Type.Object({ upload_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CompleteS3FileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id/s3_urls',
    tbValidator('param', Type.Object({ upload_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/versions/:reference_id',
    tbValidator(
      'param',
      Type.Object({
        reference_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/:file_id',
    tbValidator(
      'param',
      Type.Object({
        file_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_room_file_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_space_file_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/:file_id/downloads',
    tbValidator(
      'param',
      Type.Object({
        file_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/user_file_key',
    tbValidator(
      'param',
      Type.Object({
        file_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/folders',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/folders/:folder_id',
    tbValidator(
      'param',
      Type.Object({
        folder_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/missingFileKeys',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        room_id: Type.Optional(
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
        file_id: Type.Optional(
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
        user_id: Type.Optional(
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
        use_key: Type.Optional(
          Type.Union([
            Type.Literal('room_rescue_key'),
            Type.Literal('system_rescue_key'),
            Type.Literal('previous_user_key'),
            Type.Literal('previous_room_rescue_key'),
            Type.Literal('previous_system_rescue_key'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/pending',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/pending',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', PendingAssignmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/config',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ConfigRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/encrypt',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EncryptRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/events',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        date_start: Type.Optional(Type.String()),
        date_end: Type.Optional(Type.String()),
        type: Type.Optional(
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
        user_id: Type.Optional(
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
        status: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/groups',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/groups',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RoomGroupsAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/groups',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', RoomGroupsDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/guest_users',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RoomGuestUserAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypair',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypair',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/keypair',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypairs',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypairs',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/policies',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/policies',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RoomPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/s3_tags',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/s3_tags',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', S3TagIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/users',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/users',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RoomUsersAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/users',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RoomUsersDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/webhooks',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/webhooks',
    tbValidator(
      'param',
      Type.Object({
        room_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateRoomWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/search',
    tbValidator(
      'query',
      Type.Object({
        search_string: Type.String(),
        depth_level: Type.Optional(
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
        parent_id: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip/download',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/comments',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        hide_deleted: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/comments',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/copy_to',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CopyNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/deleted_nodes',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes/versions',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.String(),
        name: Type.String(),
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/favorite',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/favorite',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/move_to',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', MoveNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/parents',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        include_attributes: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', NewCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_attributes: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id/customerAttributes/:key',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        key: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/users',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        include_attributes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_roles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_manageable_rooms: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/event_types',
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-service-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks/:webhook_id/reset_lifetime',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-service-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key',
    tbValidator('param', Type.Object({ access_key: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/downloads/:access_key',
    tbValidator('param', Type.Object({ access_key: Type.String() })),
    tbValidator('json', PublicDownloadTokenGenerateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key',
    tbValidator('param', Type.Object({ access_key: Type.String() })),
    tbValidator('query', Type.Object({ password: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key/:token',
    tbValidator('param', Type.Object({ access_key: Type.String(), token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        generic_mimetype: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        inline: Type.Optional(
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
    tbValidator('header', Type.Object({ range: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key/:token',
    tbValidator('param', Type.Object({ access_key: Type.String(), token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        generic_mimetype: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        inline: Type.Optional(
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
    tbValidator('header', Type.Object({ range: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key',
    tbValidator('param', Type.Object({ access_key: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-share-password': Type.Optional(Type.String()),
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key',
    tbValidator('param', Type.Object({ access_key: Type.String() })),
    tbValidator('json', CreateShareUploadChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    tbValidator('param', Type.Object({ access_key: Type.String(), upload_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    tbValidator('param', Type.Object({ access_key: Type.String(), upload_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    tbValidator('json', UserFileKeyListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    tbValidator('param', Type.Object({ access_key: Type.String(), upload_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-range': Type.Optional(Type.String()),
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    tbValidator('param', Type.Object({ access_key: Type.String(), upload_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3',
    tbValidator('param', Type.Object({ access_key: Type.String(), upload_id: Type.String() })),
    tbValidator('json', CompleteS3ShareUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3_urls',
    tbValidator('param', Type.Object({ access_key: Type.String(), upload_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    tbValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/public/software/third_party_dependencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/public/software/version',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info',
    tbValidator(
      'query',
      Type.Object({
        is_enabled: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/ad',
    tbValidator(
      'query',
      Type.Object({
        is_global_available: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/openid',
    tbValidator(
      'query',
      Type.Object({
        is_global_available: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/time',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/resources/user/notifications/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/resources/users/:user_id/avatar/:uuid',
    tbValidator(
      'param',
      Type.Object({
        uuid: Type.String(),
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/groups',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/groups',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/groups',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/users',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/users',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/users',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CustomerSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypair',
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypair',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/keypair',
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypairs',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypairs',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/notifications/channels',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/notifications/channels',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', NotificationChannelActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/event_types',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks/:webhook_id/reset_lifetime',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateDownloadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', DeleteDownloadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads/:share_id/email',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', DownloadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id/qr',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateUploadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', DeleteUploadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads/:share_id/email',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UploadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id/qr',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/ad',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', TestActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/radius',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/ads',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads/:ad_id',
    tbValidator(
      'param',
      Type.Object({
        ad_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/ads/:ad_id',
    tbValidator(
      'param',
      Type.Object({
        ad_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/ads/:ad_id',
    tbValidator(
      'param',
      Type.Object({
        ad_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/openid/idps',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps/:idp_id',
    tbValidator(
      'param',
      Type.Object({
        idp_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/openid/idps/:idp_id',
    tbValidator(
      'param',
      Type.Object({
        idp_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/openid/idps/:idp_id',
    tbValidator(
      'param',
      Type.Object({
        idp_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/radius',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/radius',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RadiusConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/radius',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', RadiusConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/radius',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients',
    tbValidator(
      'query',
      Type.Object({ filter: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/oauth/clients',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/oauth/clients/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/classifications',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/classifications',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateClassificationPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/guest_users',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/guest_users',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateGuestUsersPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/mfa',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/mfa',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateMfaPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/passwords',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdatePasswordPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/policies/passwords/enforce_change',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords/:password_type',
    tbValidator(
      'param',
      Type.Object({
        password_type: Type.Union([
          Type.Literal('login'),
          Type.Literal('encryption'),
          Type.Literal('shares'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/auth',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/auth',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', AuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/defaults',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/defaults',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSystemDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/eventlog',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/eventlog',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateEventlogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/general',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/general',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateGeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/infrastructure',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/syslog',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/syslog',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSyslogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/storage/s3',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', S3ConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', S3ConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3/tags',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', S3TagCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/storage/s3/tags/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/uploads/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
      }),
    ),
    tbValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('header', Type.Object({ 'content-range': Type.Optional(Type.String()) })),
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/uploads/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account',
    tbValidator(
      'query',
      Type.Object({
        more_info: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateUserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/avatar',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/avatar',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/avatar',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/customer',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', EnableCustomerEncryptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer/keypair',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypair',
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypair',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/keypair',
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypairs',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypairs',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa',
    tbValidator('query', Type.Object({ emergency_code: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa/totp',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/mfa/totp',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', MfaTotpConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa/totp/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ valid_otp: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/password',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', ChangeUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/logout',
    tbValidator(
      'query',
      Type.Object({
        everywhere: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/notifications/config',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/notifications/config/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', NotificationConfigChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/approvals',
    tbValidator('query', Type.Object({ sort: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/approvals/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/authorizations',
    tbValidator(
      'query',
      Type.Object({ filter: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id/:authorization_id',
    tbValidator(
      'param',
      Type.Object({
        client_id: Type.String(),
        authorization_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/ping',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/profileAttributes',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/profileAttributes',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/profileAttributes',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/profileAttributes/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/download_shares',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        offset: Type.Optional(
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
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/download_shares',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/download_shares/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/download_shares/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/nodes',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        offset: Type.Optional(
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
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/nodes',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        node_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/upload_shares',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        offset: Type.Optional(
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
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/upload_shares',
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/upload_shares/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/upload_shares/:share_id',
    tbValidator(
      'param',
      Type.Object({
        share_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        include_attributes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_roles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_manageable_rooms: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users',
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        effective_roles: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/groups',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/last_admin_rooms',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/mfa/emergency_code',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/roles',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/rooms',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/userAttributes',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        limit: Type.Optional(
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id/userAttributes',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/userAttributes',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sds-date-format': Type.Optional(
          Type.Union([
            Type.Literal('UTC'),
            Type.Literal('LOCAL'),
            Type.Literal('OFFSET'),
            Type.Literal('EPOCH'),
            Type.Literal('LEET'),
          ]),
        ),
        'x-sds-auth-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id/userAttributes/:key',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        key: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-sds-auth-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
