import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        issuer: z.string(),
        redirect_uri: z.string(),
        language: z.string(),
        test: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/auth/openid/login',
    sValidator(
      'query',
      z.object({ code: z.string(), id_token: z.string().exactOptional(), state: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/auth/ping', (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/recover_username', sValidator('json', RecoverUserNameRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/auth/reset_password', sValidator('json', ResetPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/auth/reset_password/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/auth/reset_password/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('json', ResetPasswordWithTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/defaults',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/general',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/infrastructure',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/notifications/channels',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/algorithms',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/classifications',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/guest_users',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/policies/passwords',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/product_packages/current',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/info/s3_tags',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/config/settings',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/config/settings',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', ConfigOptionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/downloads/avatar/:user_id/:uuid',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()), uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/downloads/zip/:token', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/downloads/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        generic_mimetype: z.stringbool().exactOptional(),
        inline: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ range: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/downloads/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        generic_mimetype: z.stringbool().exactOptional(),
        inline: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ range: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/node_info',
    sValidator(
      'query',
      z.object({
        parent_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/audits/nodes',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/events',
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        date_start: z.string().exactOptional(),
        date_end: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        status: z.enum(['0', '2']).exactOptional(),
        user_client: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/eventlog/operations',
    sValidator('query', z.object({ is_deprecated: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/groups/:group_id',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/last_admin_rooms',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/roles',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/rooms',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/groups/:group_id/users',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/groups/:group_id/users',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/groups/:group_id/users',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ChangeGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/internal/tenant/subscription_plan',
    sValidator('header', z.object({ 'x-sds-service-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/internal/tenant/subscription_plan',
    sValidator('header', z.object({ 'x-sds-service-token': z.string() })),
    sValidator('json', SubscriptionPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes',
    sValidator(
      'query',
      z.object({
        depth_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        parent_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        room_manager: z.stringbool().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', DeleteNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/comments/:comment_id',
    sValidator('param', z.object({ comment_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ChangeNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/comments/:comment_id',
    sValidator('param', z.object({ comment_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/deleted_nodes',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', DeleteDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/deleted_nodes/actions/restore',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RestoreDeletedNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/deleted_nodes/:deleted_node_id',
    sValidator('param', z.object({ deleted_node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/favorites',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateFavoritesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateFilesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/keys',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UserFileKeySetBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateFileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', z.object({ upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', z.object({ upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', z.object({ upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-range': z.string().exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('form', z.object({ file: z.file().meta({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/files/uploads/:upload_id',
    sValidator('param', z.object({ upload_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id/s3',
    sValidator('param', z.object({ upload_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CompleteS3FileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id/s3_urls',
    sValidator('param', z.object({ upload_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/versions/:reference_id',
    sValidator('param', z.object({ reference_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/files/:file_id',
    sValidator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_room_file_key',
    sValidator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/data_space_file_key',
    sValidator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/files/:file_id/downloads',
    sValidator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/files/:file_id/user_file_key',
    sValidator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/folders',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/folders/:folder_id',
    sValidator('param', z.object({ folder_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/missingFileKeys',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        room_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        use_key: z
          .enum([
            'room_rescue_key',
            'system_rescue_key',
            'previous_user_key',
            'previous_room_rescue_key',
            'previous_system_rescue_key',
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/pending',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/pending',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', PendingAssignmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/config',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', ConfigRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/encrypt',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', EncryptRoomRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/events',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        date_start: z.string().exactOptional(),
        date_end: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RoomGroupsAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/groups',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', RoomGroupsDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/guest_users',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RoomGuestUserAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/keypair',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypairs',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypairs',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/policies',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/policies',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RoomPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/s3_tags',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/rooms/:room_id/s3_tags',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', S3TagIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/users',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/users',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RoomUsersAddBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/rooms/:room_id/users',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RoomUsersDeleteBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/rooms/:room_id/webhooks',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/nodes/rooms/:room_id/webhooks',
    sValidator('param', z.object({ room_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateRoomWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/search',
    sValidator(
      'query',
      z.object({
        search_string: z.string(),
        depth_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        parent_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/zip/download',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', ZipDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/comments',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hide_deleted: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/comments',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateNodeCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/copy_to',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CopyNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/deleted_nodes',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes/versions',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        type: z.string(),
        name: z.string(),
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/favorite',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/nodes/:node_id/favorite',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/nodes/:node_id/move_to',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', MoveNodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/nodes/:node_id/parents',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_attributes: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', NewCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_attributes: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-service-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-service-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CustomerAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id/customerAttributes/:key',
    sValidator(
      'param',
      z.object({ customer_id: z.coerce.bigint().pipe(z.int64()), key: z.string() }),
    ),
    sValidator('header', z.object({ 'x-sds-service-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/customers/:customer_id/users',
    sValidator('param', z.object({ customer_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_attributes: z.stringbool().exactOptional(),
        include_roles: z.stringbool().exactOptional(),
        include_manageable_rooms: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/event_types',
    sValidator('header', z.object({ 'x-sds-service-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/provisioning/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-service-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/provisioning/webhooks/:webhook_id/reset_lifetime',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-service-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', z.object({ access_key: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', z.object({ access_key: z.string() })),
    sValidator('json', PublicDownloadTokenGenerateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key',
    sValidator('param', z.object({ access_key: z.string() })),
    sValidator('query', z.object({ password: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/downloads/:access_key/:token',
    sValidator('param', z.object({ access_key: z.string(), token: z.string() })),
    sValidator(
      'query',
      z.object({
        generic_mimetype: z.stringbool().exactOptional(),
        inline: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ range: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key/:token',
    sValidator('param', z.object({ access_key: z.string(), token: z.string() })),
    sValidator(
      'query',
      z.object({
        generic_mimetype: z.stringbool().exactOptional(),
        inline: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ range: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key',
    sValidator('param', z.object({ access_key: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-share-password': z.string().exactOptional(),
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key',
    sValidator('param', z.object({ access_key: z.string() })),
    sValidator('json', CreateShareUploadChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', z.object({ access_key: z.string(), upload_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', z.object({ access_key: z.string(), upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    sValidator('json', UserFileKeyListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', z.object({ access_key: z.string(), upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-range': z.string().exactOptional(),
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    sValidator('form', z.object({ file: z.file().meta({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    sValidator('param', z.object({ access_key: z.string(), upload_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3',
    sValidator('param', z.object({ access_key: z.string(), upload_id: z.string() })),
    sValidator('json', CompleteS3ShareUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3_urls',
    sValidator('param', z.object({ access_key: z.string(), upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    sValidator('json', GeneratePresignedUrlsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/public/software/third_party_dependencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/public/software/version',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info',
    sValidator('query', z.object({ is_enabled: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/ad',
    sValidator('query', z.object({ is_global_available: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/system/info/auth/openid',
    sValidator('query', z.object({ is_global_available: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/public/time',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/resources/user/notifications/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/resources/users/:user_id/avatar/:uuid',
    sValidator('param', z.object({ uuid: z.string(), user_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/groups',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', GroupIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/roles/:role_id/users',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UserIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CustomerSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypair',
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypair',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/keypair',
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/keypairs',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/keypairs',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/notifications/channels',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/notifications/channels',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', NotificationChannelActivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/event_types',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/settings/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/settings/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/settings/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/settings/webhooks/:webhook_id/reset_lifetime',
    sValidator('param', z.object({ webhook_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateDownloadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', DeleteDownloadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/downloads/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateDownloadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/downloads/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/downloads/:share_id/email',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', DownloadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/downloads/:share_id/qr',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateUploadSharesBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', DeleteUploadSharesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/shares/uploads/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateUploadShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/shares/uploads/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/shares/uploads/:share_id/email',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UploadShareLinkEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/shares/uploads/:share_id/qr',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/ad',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', TestActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/actions/test/radius',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/ads',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      z.object({
        ad_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      z.object({
        ad_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateActiveDirectoryConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/ads/:ad_id',
    sValidator(
      'param',
      z.object({
        ad_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/openid/idps',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      z.object({
        idp_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      z.object({
        idp_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateOpenIdIdpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/openid/idps/:idp_id',
    sValidator(
      'param',
      z.object({
        idp_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/auth/radius',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/auth/radius',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RadiusConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/auth/radius',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', RadiusConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/auth/radius',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients',
    sValidator(
      'query',
      z.object({ filter: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/oauth/clients',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/oauth/clients/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/classifications',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/classifications',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateClassificationPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/guest_users',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/guest_users',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateGuestUsersPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/mfa',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/mfa',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateMfaPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/policies/passwords',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdatePasswordPoliciesConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/policies/passwords/enforce_change',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/policies/passwords/:password_type',
    sValidator('param', z.object({ password_type: z.enum(['login', 'encryption', 'shares']) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/auth',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/auth',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', AuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/defaults',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/defaults',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateSystemDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/eventlog',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/eventlog',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateEventlogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/general',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/general',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateGeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/infrastructure',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/settings/syslog',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/settings/syslog',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateSyslogConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/system/config/storage/s3',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', S3ConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', S3ConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/system/config/storage/s3/tags',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', S3TagCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/system/config/storage/s3/tags/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/system/config/storage/s3/tags/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/uploads/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
      }),
    ),
    sValidator('json', CompleteUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('header', z.object({ 'content-range': z.string().exactOptional() })),
    sValidator('form', z.object({ file: z.file().meta({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v4/uploads/:token', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/user/account',
    sValidator('query', z.object({ more_info: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateUserAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/avatar',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/avatar',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('form', z.object({ file: z.file().meta({ description: 'File' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/avatar',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/customer',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', EnableCustomerEncryptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/customer/keypair',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypair',
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypair',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UserKeyPairContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/keypair',
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/keypairs',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/keypairs',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', CreateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa',
    sValidator('query', z.object({ emergency_code: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/account/mfa/totp',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/account/mfa/totp',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', MfaTotpConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/account/mfa/totp/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ valid_otp: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/account/password',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', ChangeUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/logout',
    sValidator('query', z.object({ everywhere: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/notifications/config',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/notifications/config/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', NotificationConfigChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/approvals',
    sValidator('query', z.object({ sort: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/approvals/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/oauth/authorizations',
    sValidator(
      'query',
      z.object({ filter: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id',
    sValidator('param', z.object({ client_id: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id/:authorization_id',
    sValidator(
      'param',
      z.object({ client_id: z.string(), authorization_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/ping',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/profileAttributes',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/profileAttributes',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/profileAttributes',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', ProfileAttributesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/profileAttributes/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/download_shares',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/download_shares',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/download_shares/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/download_shares/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/nodes',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/nodes',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/nodes/:node_id',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/nodes/:node_id',
    sValidator('param', z.object({ node_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/user/subscriptions/upload_shares',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/user/subscriptions/upload_shares',
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    sValidator('json', UpdateSubscriptionsBulkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/user/subscriptions/upload_shares/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/user/subscriptions/upload_shares/:share_id',
    sValidator('param', z.object({ share_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_attributes: z.stringbool().exactOptional(),
        include_roles: z.stringbool().exactOptional(),
        include_manageable_rooms: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users',
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ effective_roles: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/groups',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/last_admin_rooms',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/mfa/emergency_code',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/roles',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/rooms',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/users/:user_id/userAttributes',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/users/:user_id/userAttributes',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/users/:user_id/userAttributes',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'x-sds-date-format': z.enum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET']).exactOptional(),
        'x-sds-auth-token': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UserAttributesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/users/:user_id/userAttributes/:key',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()), key: z.string() })),
    sValidator('header', z.object({ 'x-sds-auth-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
