import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        issuer: 'string',
        redirect_uri: 'string',
        language: 'string',
        test: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/auth/openid/login',
    sValidator('query', type({ code: 'string', 'id_token?': 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/auth/ping', (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/recover_username', sValidator('json', RecoverUserNameRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/reset_password', sValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v4/auth/reset_password/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v4/auth/reset_password/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('json', ResetPasswordWithTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/defaults',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/general',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/infrastructure',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/notifications/channels',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/algorithms',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/classifications',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/guest_users',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/passwords',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages/current',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/s3_tags',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/settings',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/config/settings',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', ConfigOptionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/downloads/avatar/:user_id/:uuid',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        uuid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/downloads/zip/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/downloads/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator(
      'query',
      type({
        'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/downloads/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator(
      'query',
      type({
        'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/node_info',
    sValidator(
      'query',
      type({
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/nodes',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/events',
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'date_start?': 'string',
        'date_end?': 'string',
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'user_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': "'0' | '2'",
        'user_client?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/operations',
    sValidator(
      'query',
      type({
        'is_deprecated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/groups/:group_id',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/last_admin_rooms',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/roles',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/rooms',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/users',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups/:group_id/users',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id/users',
    sValidator(
      'param',
      type({
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/internal/tenant/subscription_plan',
    sValidator('header', type({ 'x-sds-service-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/internal/tenant/subscription_plan',
    sValidator('header', type({ 'x-sds-service-token': 'string' })),
    sValidator('json', SubscriptionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes',
    sValidator(
      'query',
      type({
        'depth_level?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'room_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', DeleteNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', ChangeNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/deleted_nodes',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', DeleteDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/deleted_nodes/actions/restore',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RestoreDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/deleted_nodes/:deleted_node_id',
    sValidator(
      'param',
      type({
        deleted_node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/favorites',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateFavoritesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateFilesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/keys',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UserFileKeySetBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateFileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', type({ upload_id: 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', type({ upload_id: 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', type({ upload_id: 'string' })),
    sValidator('header', type({ 'content-range?': 'string', 'x-sds-auth-token?': 'string' })),
    sValidator('form', type({ file: type('File').describe('File') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', type({ upload_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id/s3',
    sValidator('param', type({ upload_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CompleteS3FileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id/s3_urls',
    sValidator('param', type({ upload_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/versions/:reference_id',
    sValidator(
      'param',
      type({
        reference_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/:file_id',
    sValidator(
      'param',
      type({
        file_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_room_file_key',
    sValidator(
      'param',
      type({
        file_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'version?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_space_file_key',
    sValidator(
      'param',
      type({
        file_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'version?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/:file_id/downloads',
    sValidator(
      'param',
      type({
        file_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/user_file_key',
    sValidator(
      'param',
      type({
        file_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'version?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/folders',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/folders/:folder_id',
    sValidator(
      'param',
      type({
        folder_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/missingFileKeys',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'room_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'file_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'use_key?':
          "'room_rescue_key' | 'system_rescue_key' | 'previous_user_key' | 'previous_room_rescue_key' | 'previous_system_rescue_key'",
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/pending',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/pending',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', PendingAssignmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/config',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', ConfigRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/encrypt',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', EncryptRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/events',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'date_start?': 'string',
        'date_end?': 'string',
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'user_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RoomGroupsAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', RoomGroupsDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/guest_users',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RoomGuestUserAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'version?': 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'version?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypairs',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypairs',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/policies',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/policies',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RoomPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/s3_tags',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/s3_tags',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', S3TagIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/users',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/users',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RoomUsersAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/users',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RoomUsersDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/webhooks',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/webhooks',
    sValidator(
      'param',
      type({
        room_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateRoomWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/search',
    sValidator(
      'query',
      type({
        search_string: 'string',
        'depth_level?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter?': 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip/download',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/comments',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hide_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/comments',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/copy_to',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CopyNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/deleted_nodes',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes/versions',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        type: 'string',
        name: 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/favorite',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/favorite',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/move_to',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', MoveNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/parents',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
        'include_attributes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    sValidator('json', NewCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_attributes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-service-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-service-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    sValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    sValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id/customerAttributes/:key',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        key: 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-service-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/users',
    sValidator(
      'param',
      type({
        customer_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
        'include_attributes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_manageable_rooms?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/event_types',
    sValidator('header', type({ 'x-sds-service-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-service-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks/:webhook_id/reset_lifetime',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-service-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', type({ access_key: 'string' })),
    sValidator(
      'header',
      type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', type({ access_key: 'string' })),
    sValidator('json', PublicDownloadTokenGenerateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', type({ access_key: 'string' })),
    sValidator('query', type({ 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key/:token',
    sValidator('param', type({ access_key: 'string', token: 'string' })),
    sValidator(
      'query',
      type({
        'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key/:token',
    sValidator('param', type({ access_key: 'string', token: 'string' })),
    sValidator(
      'query',
      type({
        'generic_mimetype?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'inline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key',
    sValidator('param', type({ access_key: 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-share-password?': 'string',
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key',
    sValidator('param', type({ access_key: 'string' })),
    sValidator('json', CreateShareUploadChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', type({ access_key: 'string', upload_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', type({ access_key: 'string', upload_id: 'string' })),
    sValidator(
      'header',
      type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" }),
    ),
    sValidator('json', UserFileKeyListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', type({ access_key: 'string', upload_id: 'string' })),
    sValidator(
      'header',
      type({
        'content-range?': 'string',
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
      }),
    ),
    sValidator('form', type({ file: type('File').describe('File') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', type({ access_key: 'string', upload_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3',
    sValidator('param', type({ access_key: 'string', upload_id: 'string' })),
    sValidator('json', CompleteS3ShareUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3_urls',
    sValidator('param', type({ access_key: 'string', upload_id: 'string' })),
    sValidator(
      'header',
      type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" }),
    ),
    sValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/public/software/third_party_dependencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/public/software/version',
    sValidator(
      'header',
      type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info',
    sValidator(
      'query',
      type({
        'is_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/ad',
    sValidator(
      'query',
      type({
        'is_global_available?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/openid',
    sValidator(
      'query',
      type({
        'is_global_available?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/time',
    sValidator(
      'header',
      type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/resources/user/notifications/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/resources/users/:user_id/avatar/:uuid',
    sValidator(
      'param',
      type({
        uuid: 'string',
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/roles', sValidator('header', type({ 'x-sds-auth-token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      type({
        role_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      type({
        role_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      type({
        role_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      type({
        role_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      type({
        role_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      type({
        role_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/settings', sValidator('header', type({ 'x-sds-auth-token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v4/settings',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CustomerSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypair',
    sValidator('query', type({ 'version?': 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypair',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/keypair',
    sValidator('query', type({ 'version?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypairs',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypairs',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/notifications/channels',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/notifications/channels',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', NotificationChannelActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/event_types',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks/:webhook_id/reset_lifetime',
    sValidator(
      'param',
      type({
        webhook_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateDownloadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', DeleteDownloadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads/:share_id/email',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', DownloadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id/qr',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'sort?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateUploadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', DeleteUploadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads/:share_id/email',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UploadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id/qr',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/ad',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', TestActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/radius',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/ads',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      type({
        ad_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      type({
        ad_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      type({
        ad_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/openid/idps',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      type({
        idp_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      type({
        idp_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      type({
        idp_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/radius',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/radius',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RadiusConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/radius',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', RadiusConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/radius',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients',
    sValidator('query', type({ 'filter?': 'string', 'sort?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/oauth/clients',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/classifications',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/classifications',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateClassificationPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/guest_users',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/guest_users',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateGuestUsersPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/mfa',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/mfa',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateMfaPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/passwords',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdatePasswordPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/policies/passwords/enforce_change',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords/:password_type',
    sValidator('param', type({ password_type: "'login' | 'encryption' | 'shares'" })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/auth',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/auth',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', AuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/defaults',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/defaults',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateSystemDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/eventlog',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/eventlog',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateEventlogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/general',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/general',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateGeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/infrastructure',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/syslog',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/syslog',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateSyslogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/storage/s3',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', S3ConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', S3ConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3/tags',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', S3TagCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/storage/s3/tags/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/uploads/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator(
      'header',
      type({ 'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'" }),
    ),
    sValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('header', type({ 'content-range?': 'string' })),
    sValidator('form', type({ file: type('File').describe('File') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v4/uploads/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/user/account',
    sValidator(
      'query',
      type({
        'more_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateUserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/avatar',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/avatar',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('form', type({ file: type('File').describe('File') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/avatar',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/customer',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', EnableCustomerEncryptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer/keypair',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypair',
    sValidator('query', type({ 'version?': 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypair',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/keypair',
    sValidator('query', type({ 'version?': 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypairs',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypairs',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa',
    sValidator('query', type({ emergency_code: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa/totp',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/mfa/totp',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', MfaTotpConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa/totp/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ valid_otp: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/password',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', ChangeUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/logout',
    sValidator(
      'query',
      type({
        'everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/notifications/config',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/notifications/config/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', NotificationConfigChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/approvals',
    sValidator('query', type({ 'sort?': 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/approvals/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/authorizations',
    sValidator('query', type({ 'filter?': 'string', 'sort?': 'string' })),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id/:authorization_id',
    sValidator(
      'param',
      type({
        client_id: 'string',
        authorization_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/user/ping', sValidator('header', type({ 'x-sds-auth-token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/user/profileAttributes',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/profileAttributes',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/profileAttributes',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/profileAttributes/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/download_shares',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/download_shares',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/download_shares/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/download_shares/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/nodes',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/nodes',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/nodes/:node_id',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/nodes/:node_id',
    sValidator(
      'param',
      type({
        node_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/upload_shares',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/upload_shares',
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/upload_shares/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/upload_shares/:share_id',
    sValidator(
      'param',
      type({
        share_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
        'include_attributes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_manageable_rooms?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users',
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', CreateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'effective_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/groups',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/last_admin_rooms',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/mfa/emergency_code',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/roles',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/rooms',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/userAttributes',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id/userAttributes',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/userAttributes',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sds-date-format?': "'UTC' | 'LOCAL' | 'OFFSET' | 'EPOCH' | 'LEET'",
        'x-sds-auth-token?': 'string',
      }),
    ),
    sValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id/userAttributes/:key',
    sValidator(
      'param',
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        key: 'string',
      }),
    ),
    sValidator('header', type({ 'x-sds-auth-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
