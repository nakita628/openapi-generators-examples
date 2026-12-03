import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .post('/v4/auth/login', sValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/auth/openid/login',
    sValidator(
      'query',
      v.object({
        issuer: v.string(),
        redirect_uri: v.string(),
        language: v.string(),
        test: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/auth/openid/login',
    sValidator(
      'query',
      v.object({ code: v.string(), id_token: v.optional(v.string()), state: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/auth/ping', (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/recover_username', sValidator('json', RecoverUserNameRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/reset_password', sValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/auth/reset_password/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/auth/reset_password/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('json', ResetPasswordWithTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/defaults',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/general',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/infrastructure',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/notifications/channels',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/algorithms',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/classifications',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/guest_users',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/passwords',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages/current',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/s3_tags',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/settings',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/config/settings',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', ConfigOptionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/downloads/avatar/:user_id/:uuid',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uuid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/downloads/zip/:token', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/downloads/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          generic_mimetype: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          inline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ range: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/downloads/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          generic_mimetype: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          inline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ range: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/node_info',
    sValidator(
      'query',
      v.partial(
        v.object({
          parent_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/nodes',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/events',
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          date_start: v.string(),
          date_end: v.string(),
          type: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          user_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          status: v.picklist(['0', '2']),
          user_client: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/operations',
    sValidator(
      'query',
      v.partial(
        v.object({
          is_deprecated: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/last_admin_rooms',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/roles',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/rooms',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/users',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups/:group_id/users',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id/users',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/internal/tenant/subscription_plan',
    sValidator('header', v.object({ 'x-sds-service-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/internal/tenant/subscription_plan',
    sValidator('header', v.object({ 'x-sds-service-token': v.string() })),
    sValidator('json', SubscriptionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes',
    sValidator(
      'query',
      v.partial(
        v.object({
          depth_level: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          parent_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          room_manager: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', DeleteNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', ChangeNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/deleted_nodes',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', DeleteDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/deleted_nodes/actions/restore',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RestoreDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/deleted_nodes/:deleted_node_id',
    sValidator(
      'param',
      v.object({
        deleted_node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/favorites',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateFavoritesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateFilesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/keys',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UserFileKeySetBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateFileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', v.object({ upload_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', v.object({ upload_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', v.object({ upload_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'content-range': v.string(), 'x-sds-auth-token': v.string() })),
    ),
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', v.object({ upload_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id/s3',
    sValidator('param', v.object({ upload_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CompleteS3FileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id/s3_urls',
    sValidator('param', v.object({ upload_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/versions/:reference_id',
    sValidator(
      'param',
      v.object({
        reference_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/:file_id',
    sValidator(
      'param',
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_room_file_key',
    sValidator(
      'param',
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_space_file_key',
    sValidator(
      'param',
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/:file_id/downloads',
    sValidator(
      'param',
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/user_file_key',
    sValidator(
      'param',
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/folders',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/folders/:folder_id',
    sValidator(
      'param',
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/missingFileKeys',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          room_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          file_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          user_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          use_key: v.picklist([
            'room_rescue_key',
            'system_rescue_key',
            'previous_user_key',
            'previous_room_rescue_key',
            'previous_system_rescue_key',
          ]),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/pending',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/pending',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', PendingAssignmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/config',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', ConfigRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/encrypt',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', EncryptRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/events',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          date_start: v.string(),
          date_end: v.string(),
          type: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          user_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          status: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RoomGroupsAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', RoomGroupsDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/guest_users',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RoomGuestUserAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypairs',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypairs',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/policies',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/policies',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RoomPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/s3_tags',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/s3_tags',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', S3TagIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/users',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/users',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RoomUsersAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/users',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RoomUsersDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/webhooks',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/webhooks',
    sValidator(
      'param',
      v.object({
        room_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateRoomWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/search',
    sValidator(
      'query',
      v.object({
        search_string: v.string(),
        depth_level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip/download',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/comments',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          hide_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/comments',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/copy_to',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CopyNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/deleted_nodes',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes/versions',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        type: v.string(),
        name: v.string(),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/favorite',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/favorite',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/move_to',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', MoveNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/parents',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
          include_attributes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    sValidator('json', NewCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_attributes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-service-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-service-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id/customerAttributes/:key',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        key: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-service-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/users',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
          include_attributes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_roles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_manageable_rooms: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/event_types',
    sValidator('header', v.partial(v.object({ 'x-sds-service-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-service-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks/:webhook_id/reset_lifetime',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-service-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', v.object({ access_key: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', v.object({ access_key: v.string() })),
    sValidator('json', PublicDownloadTokenGenerateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', v.object({ access_key: v.string() })),
    sValidator('query', v.partial(v.object({ password: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key/:token',
    sValidator('param', v.object({ access_key: v.string(), token: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          generic_mimetype: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          inline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ range: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key/:token',
    sValidator('param', v.object({ access_key: v.string(), token: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          generic_mimetype: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          inline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ range: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key',
    sValidator('param', v.object({ access_key: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-share-password': v.string(),
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key',
    sValidator('param', v.object({ access_key: v.string() })),
    sValidator('json', CreateShareUploadChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', v.object({ access_key: v.string(), upload_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', v.object({ access_key: v.string(), upload_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
      ),
    ),
    sValidator('json', UserFileKeyListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', v.object({ access_key: v.string(), upload_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'content-range': v.string(),
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
        }),
      ),
    ),
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', v.object({ access_key: v.string(), upload_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3',
    sValidator('param', v.object({ access_key: v.string(), upload_id: v.string() })),
    sValidator('json', CompleteS3ShareUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3_urls',
    sValidator('param', v.object({ access_key: v.string(), upload_id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
      ),
    ),
    sValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/public/software/third_party_dependencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/public/software/version',
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info',
    sValidator(
      'query',
      v.partial(
        v.object({
          is_enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/ad',
    sValidator(
      'query',
      v.partial(
        v.object({
          is_global_available: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/openid',
    sValidator(
      'query',
      v.partial(
        v.object({
          is_global_available: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/time',
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/resources/user/notifications/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/resources/users/:user_id/avatar/:uuid',
    sValidator(
      'param',
      v.object({
        uuid: v.string(),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      v.object({
        role_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      v.object({
        role_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      v.object({
        role_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      v.object({
        role_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      v.object({
        role_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      v.object({
        role_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CustomerSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypair',
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypair',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/keypair',
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypairs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypairs',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/notifications/channels',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/notifications/channels',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', NotificationChannelActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/event_types',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks/:webhook_id/reset_lifetime',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateDownloadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', DeleteDownloadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads/:share_id/email',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', DownloadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id/qr',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateUploadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', DeleteUploadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads/:share_id/email',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UploadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id/qr',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/ad',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', TestActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/radius',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/ads',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      v.object({
        ad_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      v.object({
        ad_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      v.object({
        ad_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/openid/idps',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      v.object({
        idp_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      v.object({
        idp_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      v.object({
        idp_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/radius',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/radius',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RadiusConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/radius',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', RadiusConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/radius',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients',
    sValidator('query', v.partial(v.object({ filter: v.string(), sort: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/oauth/clients',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/classifications',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/classifications',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateClassificationPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/guest_users',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/guest_users',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateGuestUsersPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/mfa',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/mfa',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateMfaPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/passwords',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdatePasswordPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/policies/passwords/enforce_change',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords/:password_type',
    sValidator('param', v.object({ password_type: v.picklist(['login', 'encryption', 'shares']) })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/auth',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/auth',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', AuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/defaults',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/defaults',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateSystemDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/eventlog',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/eventlog',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateEventlogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/general',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/general',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateGeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/infrastructure',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/syslog',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/syslog',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateSyslogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/storage/s3',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', S3ConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', S3ConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3/tags',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', S3TagCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/storage/s3/tags/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/uploads/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']) }),
      ),
    ),
    sValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('header', v.partial(v.object({ 'content-range': v.string() }))),
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v4/uploads/:token', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/user/account',
    sValidator(
      'query',
      v.partial(
        v.object({
          more_info: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateUserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/avatar',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/avatar',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/avatar',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/customer',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', EnableCustomerEncryptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer/keypair',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypair',
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypair',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/keypair',
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypairs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypairs',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa',
    sValidator('query', v.object({ emergency_code: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa/totp',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/mfa/totp',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', MfaTotpConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa/totp/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ valid_otp: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/password',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', ChangeUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/logout',
    sValidator(
      'query',
      v.partial(
        v.object({
          everywhere: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/notifications/config',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/notifications/config/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', NotificationConfigChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/approvals',
    sValidator('query', v.partial(v.object({ sort: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/approvals/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/authorizations',
    sValidator('query', v.partial(v.object({ filter: v.string(), sort: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id/:authorization_id',
    sValidator(
      'param',
      v.object({
        client_id: v.string(),
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/ping',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/profileAttributes',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/profileAttributes',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/profileAttributes',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/profileAttributes/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/download_shares',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/download_shares',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/download_shares/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/download_shares/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/nodes',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/nodes',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/nodes/:node_id',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/nodes/:node_id',
    sValidator(
      'param',
      v.object({
        node_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/upload_shares',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/upload_shares',
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/upload_shares/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/upload_shares/:share_id',
    sValidator(
      'param',
      v.object({
        share_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
          include_attributes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_roles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_manageable_rooms: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', CreateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          effective_roles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/groups',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/last_admin_rooms',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/mfa/emergency_code',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/roles',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/rooms',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/userAttributes',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id/userAttributes',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/userAttributes',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sds-date-format': v.picklist(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']),
          'x-sds-auth-token': v.string(),
        }),
      ),
    ),
    sValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id/userAttributes/:key',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        key: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-sds-auth-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
