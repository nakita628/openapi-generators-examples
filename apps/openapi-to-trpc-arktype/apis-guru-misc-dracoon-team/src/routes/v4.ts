import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActiveDirectoryAuthInfoSchema,
  ActiveDirectoryConfigListSchema,
  ActiveDirectoryConfigSchema,
  AlgorithmVersionInfoListSchema,
  AttributesResponseSchema,
  AuditNodeInfoResponseSchema,
  AuditNodeResponseSchema,
  AuthConfigSchema,
  AvatarSchema,
  ChangeUserPasswordRequestSchema,
  ChunkUploadResponseSchema,
  ClassificationPoliciesConfigSchema,
  CommentListSchema,
  CommentSchema,
  ConfigOptionListSchema,
  CopyNodeSchema,
  CreateActiveDirectoryConfigRequestSchema,
  CreateDownloadShareRequestSchema,
  CreateFileUploadRequestSchema,
  CreateFileUploadResponseSchema,
  CreateFolderRequestSchema,
  CreateGroupRequestSchema,
  CreateKeyPairRequestSchema,
  CreateOAuthClientRequestSchema,
  CreateOpenIdIdpConfigRequestSchema,
  CreateRoomRequestSchema,
  CreateShareUploadChannelResponseSchema,
  CreateUploadShareRequestSchema,
  CreateUserRequestSchema,
  CreateWebhookRequestSchema,
  CustomerDataSchema,
  CustomerListSchema,
  CustomerSchema,
  CustomerSettingsRequestSchema,
  CustomerSettingsResponseSchema,
  DeleteDeletedNodesRequestSchema,
  DeleteDownloadSharesRequestSchema,
  DeleteNodesRequestSchema,
  DeleteUploadSharesRequestSchema,
  DeletedNodeSchema,
  DeletedNodeSummaryListSchema,
  DeletedNodeVersionsListSchema,
  DownloadShareListSchema,
  DownloadShareSchema,
  DownloadTokenGenerateResponseSchema,
  EmergencyMfaCodeResponseSchema,
  EnableCustomerEncryptionRequestSchema,
  EventTypeListSchema,
  EventlogConfigSchema,
  FileKeySchema,
  FileVersionListSchema,
  GeneralSettingsInfoSchema,
  GeneralSettingsSchema,
  GroupListSchema,
  GroupSchema,
  GroupUserListSchema,
  GuestUsersPoliciesConfigSchema,
  InfrastructurePropertiesSchema,
  KeyValueEntrySchema,
  LastAdminGroupRoomListSchema,
  LastAdminUserRoomListSchema,
  LogEventListSchema,
  LogOperationListSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  MfaConfigSchema,
  MfaPoliciesConfigSchema,
  MfaTotpConfirmationRequestSchema,
  MissingKeysResponseSchema,
  MoveNodeSchema,
  NewCustomerRequestSchema,
  NewCustomerResponseSchema,
  NodeListSchema,
  NodeParentListSchema,
  NodeSchema,
  NotificationChannelActivationRequestSchema,
  NotificationChannelListSchema,
  NotificationConfigListSchema,
  NotificationConfigSchema,
  NotificationScopeListSchema,
  OAuthApprovalSchema,
  OAuthAuthorizationSchema,
  OAuthClientSchema,
  ObjectExpirationSchema,
  OpenIdAuthInfoSchema,
  OpenIdIdpConfigSchema,
  PasswordPoliciesConfigSchema,
  PendingAssignmentListSchema,
  PendingAssignmentsRequestSchema,
  PresignedUrlListSchema,
  PrivateKeyContainerSchema,
  ProductPackageResponseListSchema,
  ProfileAttributesRequestSchema,
  ProfileAttributesSchema,
  PublicDownloadShareSchema,
  PublicDownloadTokenGenerateResponseSchema,
  PublicKeyContainerSchema,
  PublicUploadShareSchema,
  PublicUploadedFileDataSchema,
  RadiusConfigCreateRequestSchema,
  RadiusConfigSchema,
  RadiusConfigUpdateRequestSchema,
  RecoverUserNameRequestSchema,
  ResetPasswordRequestSchema,
  ResetPasswordTokenValidateResponseSchema,
  RestoreDeletedNodesRequestSchema,
  RoleGroupListSchema,
  RoleListSchema,
  RoleUserListSchema,
  RoomGroupListSchema,
  RoomGroupsAddBatchRequestItemSchema,
  RoomGuestUserInvitationSchema,
  RoomPoliciesSchema,
  RoomTreeDataListSchema,
  RoomUserListSchema,
  RoomUsersAddBatchRequestItemSchema,
  RoomWebhookAssignmentSchema,
  RoomWebhookListSchema,
  S3ConfigCreateRequestSchema,
  S3ConfigSchema,
  S3ConfigUpdateRequestSchema,
  S3FileUploadPartSchema,
  S3FileUploadStatusSchema,
  S3ShareUploadStatusSchema,
  S3TagCreateRequestSchema,
  S3TagListSchema,
  S3TagSchema,
  SdsServerTimeSchema,
  SoftwareVersionDataSchema,
  SubscribedDownloadShareListSchema,
  SubscribedDownloadShareSchema,
  SubscribedNodeListSchema,
  SubscribedNodeSchema,
  SubscribedUploadShareListSchema,
  SubscribedUploadShareSchema,
  SubscriptionPlanRequestSchema,
  SubscriptionPlanResponseSchema,
  SyslogConfigSchema,
  SystemDefaultsSchema,
  SystemInfoSchema,
  TestActiveDirectoryConfigRequestSchema,
  TestActiveDirectoryConfigResponseSchema,
  ThirdPartyDependenciesDataSchema,
  TotpSetupResponseSchema,
  UpdateClassificationPoliciesConfigSchema,
  UpdateCustomerResponseSchema,
  UpdateDownloadSharesBulkRequestSchema,
  UpdateEventlogConfigSchema,
  UpdateFavoritesBulkRequestSchema,
  UpdateFilesBulkRequestSchema,
  UpdateGeneralSettingsSchema,
  UpdateGuestUsersPoliciesConfigSchema,
  UpdateMfaPoliciesConfigSchema,
  UpdatePasswordPoliciesConfigSchema,
  UpdateSubscriptionsBulkRequestSchema,
  UpdateSyslogConfigSchema,
  UpdateSystemDefaultsSchema,
  UpdateUploadSharesBulkRequestSchema,
  UpdateUserAccountRequestSchema,
  UploadShareListSchema,
  UploadShareSchema,
  UserAccountSchema,
  UserAuthDataUpdateRequestSchema,
  UserAuthMethodSchema,
  UserDataSchema,
  UserFileKeyListSchema,
  UserFileKeySchema,
  UserFileKeySetBatchRequestSchema,
  UserGroupListSchema,
  UserKeyPairContainerSchema,
  UserListSchema,
  UserMfaStatusResponseSchema,
  WebhookListSchema,
  WebhookSchema,
  ZipDownloadRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  postV4AuthLogin: t.procedure
    .input(LoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AuthOpenidLogin: t.procedure
    .input(type({ issuer: 'string', redirect_uri: 'string', language: 'string', test: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4AuthOpenidLogin: t.procedure
    .input(type({ code: 'string', 'id_token?': 'string', state: 'string' }))
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AuthPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4AuthRecoverUsername: t.procedure.input(RecoverUserNameRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4AuthResetPassword: t.procedure.input(ResetPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4AuthResetPasswordToken: t.procedure
    .input(type({ token: 'string' }))
    .output(ResetPasswordTokenValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AuthResetPasswordToken: t.procedure
    .input(type({ token: 'string', password: type('string').describe('New password') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoDefaults: t.procedure.output(SystemDefaultsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoGeneral: t.procedure.output(GeneralSettingsInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoInfrastructure: t.procedure.output(InfrastructurePropertiesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoNotificationsChannels: t.procedure
    .output(NotificationChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesAlgorithms: t.procedure
    .output(AlgorithmVersionInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesClassifications: t.procedure
    .output(ClassificationPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesGuestUsers: t.procedure
    .output(GuestUsersPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesPasswords: t.procedure.output(PasswordPoliciesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoProductPackages: t.procedure.output(ProductPackageResponseListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoProductPackagesCurrent: t.procedure
    .output(ProductPackageResponseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoS3Tags: t.procedure.output(S3TagListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigSettings: t.procedure.output(ConfigOptionListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4ConfigSettings: t.procedure.input(ConfigOptionListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4DownloadsAvatarUserIdUuid: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        uuid: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4DownloadsZipToken: t.procedure.input(type({ token: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4DownloadsToken: t.procedure
    .input(type({ token: 'string', 'generic_mimetype?': 'boolean', 'inline?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4DownloadsToken: t.procedure
    .input(type({ token: 'string', 'generic_mimetype?': 'boolean', 'inline?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogAuditsNodeInfo: t.procedure
    .input(
      type({
        'parent_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(AuditNodeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogAuditsNodes: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(type(AuditNodeResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogEvents: t.procedure
    .input(
      type({
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'date_start?': 'string',
        'date_end?': 'string',
        'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': "'0' | '2'",
        'user_client?': 'string',
      }),
    )
    .output(LogEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogOperations: t.procedure
    .input(type({ 'is_deprecated?': 'boolean' }))
    .output(LogOperationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Groups: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Groups: t.procedure
    .input(CreateGroupRequestSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupId: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4GroupsGroupId: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expiration?': ObjectExpirationSchema,
        'name?': type('string').describe('Group name'),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4GroupsGroupId: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdLastAdminRooms: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(LastAdminGroupRoomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdRoles: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdRooms: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(RoomTreeDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdUsers: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(GroupUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4GroupsGroupIdUsers: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of user IDs'),
        )
          .array()
          .describe('List of user IDs'),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4GroupsGroupIdUsers: t.procedure
    .input(
      type({
        group_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of user IDs'),
        )
          .array()
          .describe('List of user IDs'),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4InternalTenantSubscriptionPlan: t.procedure
    .output(SubscriptionPlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4InternalTenantSubscriptionPlan: t.procedure
    .input(SubscriptionPlanRequestSchema)
    .output(SubscriptionPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Nodes: t.procedure
    .input(
      type({
        'depth_level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'parent_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'room_manager?': 'boolean',
        'filter?': 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(NodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4Nodes: t.procedure.input(DeleteNodesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4NodesCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        text: type('string').describe('Comment text'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesDeletedNodes: t.procedure.input(DeleteDeletedNodesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4NodesDeletedNodesActionsRestore: t.procedure
    .input(RestoreDeletedNodesRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesDeletedNodesDeletedNodeId: t.procedure
    .input(
      type({
        deleted_node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DeletedNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFavorites: t.procedure.input(UpdateFavoritesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4NodesFiles: t.procedure.input(UpdateFilesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4NodesFilesKeys: t.procedure.input(UserFileKeySetBatchRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4NodesFilesUploads: t.procedure
    .input(CreateFileUploadRequestSchema)
    .output(CreateFileUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesUploadsUploadId: t.procedure
    .input(type({ upload_id: 'string' }))
    .output(S3FileUploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesUploadsUploadId: t.procedure
    .input(
      type({
        upload_id: 'string',
        'fileKey?': FileKeySchema,
        'fileName?': type('string').describe('New file name to store with'),
        'keepShareLinks?': type('boolean').describe(
          'Preserve Download Share Links and point them to the new node.',
        ),
        'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        ),
        'userFileKeyList?': UserFileKeyListSchema,
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesUploadsUploadId: t.procedure
    .input(type({ upload_id: 'string' }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesFilesUploadsUploadId: t.procedure
    .input(type({ upload_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesUploadsUploadIdS3: t.procedure
    .input(
      type({
        upload_id: 'string',
        'fileKey?': FileKeySchema,
        'fileName?': type('string').describe('New file name to store with'),
        'keepShareLinks?': type('boolean').describe(
          'Preserve Download Share Links and point them to the new node.',
        ),
        parts: type(S3FileUploadPartSchema).array().describe('List of S3 file upload parts'),
        'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesUploadsUploadIdS3Urls: t.procedure
    .input(
      type({
        upload_id: 'string',
        firstPartNumber: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('First part number of a range of requested presigned URLs (for S3 it is: `1`)'),
        lastPartNumber: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Last part number of a range of requested presigned URLs'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
          ),
      }),
    )
    .output(PresignedUrlListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesVersionsReferenceId: t.procedure
    .input(
      type({
        reference_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(FileVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesFileId: t.procedure
    .input(
      type({
        file_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'classification?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
        ),
        'expiration?': ObjectExpirationSchema,
        'name?': type('string').describe('File name'),
        'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
        'timestampCreation?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
        'timestampModification?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdDataRoomFileKey: t.procedure
    .input(
      type({
        file_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'version?': 'string',
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdDataSpaceFileKey: t.procedure
    .input(
      type({
        file_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'version?': 'string',
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesFileIdDownloads: t.procedure
    .input(
      type({
        file_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdUserFileKey: t.procedure
    .input(
      type({
        file_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'version?': 'string',
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFolders: t.procedure
    .input(CreateFolderRequestSchema)
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFoldersFolderId: t.procedure
    .input(
      type({
        folder_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'classification?': type('1 | 2 | 3 | 4').describe(
          '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        ),
        'name?': type('string').describe('Folder name'),
        'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
        'timestampCreation?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
        'timestampModification?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesMissingFileKeys: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'room_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'file_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'use_key?':
          "'room_rescue_key' | 'system_rescue_key' | 'previous_user_key' | 'previous_room_rescue_key' | 'previous_system_rescue_key'",
      }),
    )
    .output(MissingKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRooms: t.procedure
    .input(CreateRoomRequestSchema)
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsPending: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PendingAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsPending: t.procedure.input(PendingAssignmentsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4NodesRoomsRoomId: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name'),
        'notes?': type('string').describe('User notes\n\nUse empty string to remove.'),
        'quota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Quota in byte'),
        'timestampCreation?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('&#128640; Since v4.22.0\n\nTime the node was created on external file system'),
        'timestampModification?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdConfig: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'adminGroupIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of group ids\n\nA room requires at least one admin (user or group)'),
        )
          .array()
          .describe('List of group ids\n\nA room requires at least one admin (user or group)'),
        'adminIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of user ids\n\nA room requires at least one admin (user or group)'),
        )
          .array()
          .describe('List of user ids\n\nA room requires at least one admin (user or group)'),
        'classification?': type('1 | 2 | 3 | 4').describe(
          'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
        ),
        'hasActivitiesLog?': type('boolean').describe('Is activities log active (for rooms only)'),
        'inheritPermissions?': type('boolean').describe(
          'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
        ),
        'newGroupMemberAcceptance?': type("'autoallow' | 'pending'").describe(
          'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
        ),
        'recycleBinRetentionPeriod?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
        ).describe('Retention period for deleted nodes in days'),
        'takeOverPermissions?': type('boolean').describe('Take over existing permissions'),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdEncrypt: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'dataRoomRescueKey?': UserKeyPairContainerSchema,
        isEncrypted: type('boolean').describe('Encryption state'),
        'useDataSpaceRescueKey?': type('boolean').describe(
          'Use system emergency password (rescue key) for files in this room',
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdEvents: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'date_start?': 'string',
        'date_end?': 'string',
        'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(LogEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(RoomGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(RoomGroupsAddBatchRequestItemSchema)
          .array()
          .describe('List of room-group mappings'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of group IDs'),
        )
          .array()
          .describe('List of group IDs'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdGuestUsers: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        roomGuestInvitations: type(RoomGuestUserInvitationSchema)
          .array()
          .describe('List of room-user mappings'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'version?': 'string',
      }),
    )
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        privateKeyContainer: PrivateKeyContainerSchema,
        publicKeyContainer: PublicKeyContainerSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'version?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdKeypairs: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(UserKeyPairContainerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdKeypairs: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        previousPrivateKey: PrivateKeyContainerSchema,
        privateKeyContainer: PrivateKeyContainerSchema,
        publicKeyContainer: PublicKeyContainerSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdPolicies: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RoomPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdPolicies: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'defaultExpirationPeriod?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdS3Tags: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(S3TagListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdS3Tags: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of S3 tag IDs'),
        )
          .array()
          .describe('List of S3 tag IDs'),
      }),
    )
    .output(S3TagListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(RoomUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(RoomUsersAddBatchRequestItemSchema)
          .array()
          .describe('List of room-user mappings'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of user IDs'),
        )
          .array()
          .describe('List of user IDs'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdWebhooks: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(RoomWebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdWebhooks: t.procedure
    .input(
      type({
        room_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(RoomWebhookAssignmentSchema)
          .array()
          .describe('Assign a webhook to a room to use it for node actions within the room '),
      }),
    )
    .output(RoomWebhookListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesSearch: t.procedure
    .input(
      type({
        search_string: 'string',
        'depth_level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'parent_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter?': 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(NodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesZip: t.procedure
    .input(ZipDownloadRequestSchema)
    .output(DownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesZipDownload: t.procedure.input(ZipDownloadRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4NodesNodeId: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeId: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdComments: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hide_deleted?': 'boolean',
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdComments: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        text: type('string').describe('Comment text'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdCopyTo: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'items?': type(CopyNodeSchema).array().describe('List of nodes to be copied'),
        'keepShareLinks?': type('boolean').describe(
          'Preserve Download Share Links and point them to the new node.',
        ),
        'nodeIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Node IDs\n\nPlease use `items` instead.'),
        )
          .array()
          .describe('&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.'),
        'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdDeletedNodes: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter?': 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DeletedNodeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeIdDeletedNodes: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdDeletedNodesVersions: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: 'string',
        name: 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DeletedNodeVersionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdFavorite: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeIdFavorite: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdMoveTo: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'items?': type(MoveNodeSchema).array().describe('List of nodes to be moved'),
        'keepShareLinks?': type('boolean').describe(
          'Preserve Download Share Links and point them to the new node.',
        ),
        'nodeIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Node IDs\n\nPlease use `items` instead.'),
        )
          .array()
          .describe('&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.'),
        'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdParents: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(NodeParentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomers: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
        'include_attributes?': 'boolean',
      }),
    )
    .output(CustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningCustomers: t.procedure
    .input(NewCustomerRequestSchema)
    .output(NewCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_attributes?': 'boolean',
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'companyName?': type('string').describe('Company name'),
        customerContractType: type("'demo' | 'free' | 'pay'").describe('Customer type'),
        'isLocked?': type('boolean').describe(
          'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
        ),
        'lockStatus?': type('boolean').describe(
          '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
        ),
        'providerCustomerId?': type('string').describe('Provider customer ID'),
        'quotaMax?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
          ),
        'userMax?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximal number of users',
        ),
        'webhooksMax?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
      }),
    )
    .output(UpdateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(KeyValueEntrySchema).array().describe('List of customer attributes'),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(KeyValueEntrySchema).array().describe('List of customer attributes'),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        key: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerIdUsers: t.procedure
    .input(
      type({
        customer_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
        'include_attributes?': 'boolean',
        'include_roles?': 'boolean',
        'include_manageable_rooms?': 'boolean',
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningWebhooks: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningWebhooksEventTypes: t.procedure.output(EventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'eventTypeNames?': type(type('string').describe('List of names of event types'))
          .array()
          .describe('List of names of event types'),
        'isEnabled?': type('boolean').describe('Is enabled'),
        'name?': type('string').describe('Name'),
        'secret?': type('string').describe('Secret; used for event message signatures'),
        'triggerExampleEvent?': type('boolean').describe(
          'If set to true, an example event is being created',
        ),
        'url?': type('string').describe('URL (must begin with the `HTTPS` scheme)'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningWebhooksWebhookIdResetLifetime: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesDownloadsAccessKey: t.procedure
    .input(type({ access_key: 'string' }))
    .output(PublicDownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesDownloadsAccessKey: t.procedure
    .input(
      type({
        access_key: 'string',
        'password?': type('string').describe('Password (only for password-protected shares)'),
      }),
    )
    .output(PublicDownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4PublicSharesDownloadsAccessKey: t.procedure
    .input(type({ access_key: 'string', 'password?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesDownloadsAccessKeyToken: t.procedure
    .input(
      type({
        access_key: 'string',
        token: 'string',
        'generic_mimetype?': 'boolean',
        'inline?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4PublicSharesDownloadsAccessKeyToken: t.procedure
    .input(
      type({
        access_key: 'string',
        token: 'string',
        'generic_mimetype?': 'boolean',
        'inline?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesUploadsAccessKey: t.procedure
    .input(type({ access_key: 'string' }))
    .output(PublicUploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKey: t.procedure
    .input(
      type({
        access_key: 'string',
        'directS3Upload?': type('boolean').describe(
          '&#128640; Since v4.15.0\n\nUpload direct to S3',
        ),
        name: type('string').describe('File name'),
        'password?': type('string').describe('Password'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File size in byte'),
        'timestampCreation?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
        ),
        'timestampModification?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
        ),
      }),
    )
    .output(CreateShareUploadChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(type({ access_key: 'string', upload_id: 'string' }))
    .output(S3ShareUploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(
      type({
        access_key: 'string',
        upload_id: 'string',
        'items?': type(UserFileKeySchema).array().describe('List of user file keys'),
      }),
    )
    .output(PublicUploadedFileDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(type({ access_key: 'string', upload_id: 'string' }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(type({ access_key: 'string', upload_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4PublicSharesUploadsAccessKeyUploadIdS3: t.procedure
    .input(
      type({
        access_key: 'string',
        upload_id: 'string',
        parts: type(S3FileUploadPartSchema).array().describe('List of S3 file upload parts'),
        'userFileKeyList?': type(UserFileKeySchema).array().describe('List of user file keys'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKeyUploadIdS3Urls: t.procedure
    .input(
      type({
        access_key: 'string',
        upload_id: 'string',
        firstPartNumber: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('First part number of a range of requested presigned URLs (for S3 it is: `1`)'),
        lastPartNumber: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Last part number of a range of requested presigned URLs'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
          ),
      }),
    )
    .output(PresignedUrlListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSoftwareThirdPartyDependencies: t.procedure
    .output(type(ThirdPartyDependenciesDataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSoftwareVersion: t.procedure.output(SoftwareVersionDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4PublicSystemInfo: t.procedure
    .input(type({ 'is_enabled?': 'boolean' }))
    .output(SystemInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSystemInfoAuthAd: t.procedure
    .input(type({ 'is_global_available?': 'boolean' }))
    .output(ActiveDirectoryAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSystemInfoAuthOpenid: t.procedure
    .input(type({ 'is_global_available?': 'boolean' }))
    .output(OpenIdAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicTime: t.procedure.output(SdsServerTimeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ResourcesUserNotificationsScopes: t.procedure
    .output(NotificationScopeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ResourcesUsersUserIdAvatarUuid: t.procedure
    .input(
      type({
        uuid: 'string',
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AvatarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Roles: t.procedure.output(RoleListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4RolesRoleIdGroups: t.procedure
    .input(
      type({
        role_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(RoleGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4RolesRoleIdGroups: t.procedure
    .input(
      type({
        role_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of group IDs'),
        )
          .array()
          .describe('List of group IDs'),
      }),
    )
    .output(RoleGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4RolesRoleIdGroups: t.procedure
    .input(
      type({
        role_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of group IDs'),
        )
          .array()
          .describe('List of group IDs'),
      }),
    )
    .output(RoleGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4RolesRoleIdUsers: t.procedure
    .input(
      type({
        role_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(RoleUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4RolesRoleIdUsers: t.procedure
    .input(
      type({
        role_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of user IDs'),
        )
          .array()
          .describe('List of user IDs'),
      }),
    )
    .output(RoleUserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4RolesRoleIdUsers: t.procedure
    .input(
      type({
        role_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('List of user IDs'),
        )
          .array()
          .describe('List of user IDs'),
      }),
    )
    .output(RoleUserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Settings: t.procedure.output(CustomerSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4Settings: t.procedure
    .input(CustomerSettingsRequestSchema)
    .output(CustomerSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsKeypair: t.procedure
    .input(type({ 'version?': 'string' }))
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsKeypair: t.procedure.input(UserKeyPairContainerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4SettingsKeypair: t.procedure.input(type({ 'version?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SettingsKeypairs: t.procedure.output(type(UserKeyPairContainerSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SettingsKeypairs: t.procedure.input(CreateKeyPairRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SettingsNotificationsChannels: t.procedure
    .output(NotificationChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SettingsNotificationsChannels: t.procedure
    .input(NotificationChannelActivationRequestSchema)
    .output(NotificationChannelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsWebhooks: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsWebhooksEventTypes: t.procedure.output(EventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SettingsWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SettingsWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'eventTypeNames?': type(type('string').describe('List of names of event types'))
          .array()
          .describe('List of names of event types'),
        'isEnabled?': type('boolean').describe('Is enabled'),
        'name?': type('string').describe('Name'),
        'secret?': type('string').describe('Secret; used for event message signatures'),
        'triggerExampleEvent?': type('boolean').describe(
          'If set to true, an example event is being created',
        ),
        'url?': type('string').describe('URL (must begin with the `HTTPS` scheme)'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SettingsWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsWebhooksWebhookIdResetLifetime: t.procedure
    .input(
      type({
        webhook_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesDownloads: t.procedure
    .input(
      type({
        'filter?': 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DownloadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesDownloads: t.procedure.input(UpdateDownloadSharesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SharesDownloads: t.procedure
    .input(CreateDownloadShareRequestSchema)
    .output(DownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesDownloads: t.procedure.input(DeleteDownloadSharesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SharesDownloadsShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesDownloadsShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'defaultCountry?': type('string').describe('Country shorthand symbol (cf. ISO 3166-2)'),
        'expiration?': ObjectExpirationSchema,
        'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
        'maxDownloads?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Max allowed downloads'),
        'name?': type('string').describe('Alias name'),
        'notes?': type('string').describe('User notes'),
        'notifyCreator?': type('boolean').describe(
          '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
        ),
        'password?': type('string').describe('Access password, not allowed for encrypted shares'),
        'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
        'resetMaxDownloads?': type('boolean').describe(
          "Set 'true' to reset 'maxDownloads' for Download Share.",
        ),
        'resetPassword?': type('boolean').describe(
          "Set 'true' to reset 'password' for Download Share.",
        ),
        'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
        'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
        'textMessageRecipients?': type(
          type('string').describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
        )
          .array()
          .describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
      }),
    )
    .output(DownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesDownloadsShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SharesDownloadsShareIdEmail: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Notification email content'),
        'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
        recipients: type(type('string').describe('List of recipient email addresses'))
          .array()
          .describe('List of recipient email addresses'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesDownloadsShareIdQr: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesUploads: t.procedure
    .input(
      type({
        'filter?': 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(UploadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesUploads: t.procedure.input(UpdateUploadSharesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SharesUploads: t.procedure
    .input(CreateUploadShareRequestSchema)
    .output(UploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesUploads: t.procedure.input(DeleteUploadSharesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SharesUploadsShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesUploadsShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'defaultCountry?': type('string').describe('Country shorthand symbol (cf. ISO 3166-2)'),
        'expiration?': ObjectExpirationSchema,
        'filesExpiryPeriod?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Number of days after which uploaded files expire'),
        'internalNotes?': type('string').describe('&#128640; Since v4.11.0\n\nInternal notes'),
        'maxSize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximal total size of uploaded files (in bytes)'),
        'maxSlots?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximal amount of files to upload',
        ),
        'name?': type('string').describe('Alias name'),
        'notes?': type('string').describe('User notes'),
        'notifyCreator?': type('boolean').describe(
          '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
        ),
        'password?': type('string').describe('Password'),
        'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
        'resetFilesExpiryPeriod?': type('boolean').describe(
          "Set 'true' to reset 'filesExpiryPeriod' for Upload Share",
        ),
        'resetMaxSize?': type('boolean').describe("Set 'true' to reset 'maxSize' for Upload Share"),
        'resetMaxSlots?': type('boolean').describe(
          "Set 'true' to reset 'maxSlots' for Upload Share",
        ),
        'resetPassword?': type('boolean').describe(
          "Set 'true' to reset 'password' for Upload Share.",
        ),
        'showCreatorName?': type('boolean').describe('Show creator first and last name.'),
        'showCreatorUsername?': type('boolean').describe('Show creator email address.'),
        'showUploadedFiles?': type('boolean').describe('Allow display of already uploaded files'),
        'textMessageRecipients?': type(
          type('string').describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
        )
          .array()
          .describe('List of recipient FQTNs\n\nE.123 / E.164 Format'),
      }),
    )
    .output(UploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesUploadsShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SharesUploadsShareIdEmail: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Notification email content'),
        'receiverLanguage?': type('string').describe('Language tag for messages to receiver'),
        recipients: type(type('string').describe('List of recipient email addresses'))
          .array()
          .describe('List of recipient email addresses'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesUploadsShareIdQr: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigActionsTestAd: t.procedure
    .input(TestActiveDirectoryConfigRequestSchema)
    .output(TestActiveDirectoryConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigActionsTestRadius: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SystemConfigAuthAds: t.procedure.output(ActiveDirectoryConfigListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SystemConfigAuthAds: t.procedure
    .input(CreateActiveDirectoryConfigRequestSchema)
    .output(ActiveDirectoryConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthAdsAdId: t.procedure
    .input(type({ ad_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ActiveDirectoryConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigAuthAdsAdId: t.procedure
    .input(
      type({
        ad_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'adExportGroup?': type('string').describe(
          'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
        ),
        'alias?': type('string').describe('Unique name for an Active Directory configuration'),
        'createHomeFolder?': type('boolean').describe(
          "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
        ),
        'homeFolderParent?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
          ),
        'ldapUsersDomain?': type('string').describe(
          'Search scope of Active Directory; only users below this node can log on.',
        ),
        'sdsImportGroup?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
          ),
        'serverAdminName?': type('string').describe(
          'Distinguished Name (DN) of Active Directory administrative account',
        ),
        'serverAdminPassword?': type('string').describe(
          'Password of Active Directory administrative account',
        ),
        'serverIp?': type('string').describe('IPv4 or IPv6 address or host name'),
        'serverPort?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Port'),
        'sslFingerPrint?': type('string').describe(
          'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
        ),
        'useLdaps?': type('boolean').describe(
          'Determines whether LDAPS should be used instead of plain LDAP.',
        ),
        'userFilter?': type('string').describe(
          'Name of Active Directory attribute that is used as login name.',
        ),
        'userImport?': type('boolean').describe(
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        ),
      }),
    )
    .output(ActiveDirectoryConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthAdsAdId: t.procedure
    .input(type({ ad_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthOpenidIdps: t.procedure
    .output(type(OpenIdIdpConfigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigAuthOpenidIdps: t.procedure
    .input(CreateOpenIdIdpConfigRequestSchema)
    .output(OpenIdIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(type({ idp_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(OpenIdIdpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(
      type({
        idp_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'authorizationEndPointUrl?': type('string').describe('URL of the authorization endpoint'),
        'clientId?': type('string').describe('ID of the OpenID client'),
        'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
        'fallbackMappingClaim?': type('string').describe(
          'Name of the claim which is used for the user mapping fallback.',
        ),
        'flow?': type("'authorization_code' | 'hybrid'").describe(
          '&#128640; Since v4.11.0\n\nFlow, which is used at authentication',
        ),
        'issuer?': type('string').describe(
          'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
        ),
        'jwksEndPointUrl?': type('string').describe('URL of the JWKS endpoint'),
        'mappingClaim?': type('string').describe(
          'Name of the claim which is used for the user mapping.',
        ),
        'name?': type('string').describe('Name of the IDP'),
        'pkceChallengeMethod?': type('string').describe(
          'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        ),
        'pkceEnabled?': type('boolean').describe(
          'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
        ),
        'redirectUris?': type(
          type('string').describe('URIs, to which a user is redirected after authorization.'),
        )
          .array()
          .describe('URIs, to which a user is redirected after authorization.'),
        'resetFallbackMappingClaim?': type('boolean').describe(
          'Set `true` to reset `fallbackMappingClaim`.',
        ),
        'scopes?': type(
          type('string').describe(
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
          ),
        )
          .array()
          .describe(
            'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
          ),
        'tokenEndPointUrl?': type('string').describe('URL of the token endpoint'),
        'userImportEnabled?': type('boolean').describe(
          'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
        ),
        'userImportGroup?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
          ),
        'userInfoEndPointUrl?': type('string').describe('URL of the user info endpoint'),
        'userInfoSource?': type("'user_info_endpoint' | 'id_token'").describe(
          '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
        ),
        'userManagementUrl?': type('string').describe(
          'URL of the user management UI.\n\nUse empty string to remove.',
        ),
        'userUpdateEnabled?': type('boolean').describe(
          'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
        ),
      }),
    )
    .output(OpenIdIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(type({ idp_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthRadius: t.procedure.output(RadiusConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigAuthRadius: t.procedure
    .input(RadiusConfigUpdateRequestSchema)
    .output(RadiusConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigAuthRadius: t.procedure
    .input(RadiusConfigCreateRequestSchema)
    .output(RadiusConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthRadius: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SystemConfigOauthClients: t.procedure
    .input(type({ 'filter?': 'string', 'sort?': 'string' }))
    .output(type(OAuthClientSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigOauthClients: t.procedure
    .input(CreateOAuthClientRequestSchema)
    .output(OAuthClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigOauthClientsClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .output(OAuthClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigOauthClientsClientId: t.procedure
    .input(
      type({
        client_id: 'string',
        'accessTokenValidity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Validity of the access token in seconds.'),
        'approvalValidity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.'),
        'clientName?': type('string').describe(
          'Name, which is shown at the client configuration and authorization.',
        ),
        'clientSecret?': type('string').describe('Secret, which client uses at authentication.'),
        'clientType?': type("'confidential' | 'public'").describe(
          'Determines whether client is a confidential or public client.',
        ),
        grantTypes: type(
          "'authorization_code' | 'client_credentials' | 'implicit' | 'password' | 'refresh_token'",
        ).describe(
          'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
        ),
        'isEnabled?': type('boolean').describe('Determines whether client is enabled.'),
        'redirectUris?': type(
          type('string').describe('URIs, to which a user is redirected after authorization.'),
        )
          .array()
          .describe('URIs, to which a user is redirected after authorization.'),
        'refreshTokenValidity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Validity of the refresh token in seconds.'),
      }),
    )
    .output(OAuthClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigOauthClientsClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesClassifications: t.procedure
    .output(ClassificationPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigPoliciesClassifications: t.procedure
    .input(UpdateClassificationPoliciesConfigSchema)
    .output(ClassificationPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesGuestUsers: t.procedure
    .output(GuestUsersPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigPoliciesGuestUsers: t.procedure
    .input(UpdateGuestUsersPoliciesConfigSchema)
    .output(GuestUsersPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesMfa: t.procedure.output(MfaPoliciesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigPoliciesMfa: t.procedure
    .input(UpdateMfaPoliciesConfigSchema)
    .output(MfaPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesPasswords: t.procedure.output(PasswordPoliciesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigPoliciesPasswords: t.procedure
    .input(UpdatePasswordPoliciesConfigSchema)
    .output(PasswordPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigPoliciesPasswordsEnforceChange: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SystemConfigPoliciesPasswordsPasswordType: t.procedure
    .input(type({ password_type: "'login' | 'encryption' | 'shares'" }))
    .output(PasswordPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsAuth: t.procedure.output(AuthConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsAuth: t.procedure
    .input(AuthConfigSchema)
    .output(AuthConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsDefaults: t.procedure.output(SystemDefaultsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsDefaults: t.procedure
    .input(UpdateSystemDefaultsSchema)
    .output(SystemDefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsEventlog: t.procedure.output(EventlogConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsEventlog: t.procedure
    .input(UpdateEventlogConfigSchema)
    .output(EventlogConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsGeneral: t.procedure.output(GeneralSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsGeneral: t.procedure
    .input(UpdateGeneralSettingsSchema)
    .output(GeneralSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsInfrastructure: t.procedure
    .output(InfrastructurePropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsSyslog: t.procedure.output(SyslogConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsSyslog: t.procedure
    .input(UpdateSyslogConfigSchema)
    .output(SyslogConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigStorageS3: t.procedure.output(S3ConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigStorageS3: t.procedure
    .input(S3ConfigUpdateRequestSchema)
    .output(S3ConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigStorageS3: t.procedure
    .input(S3ConfigCreateRequestSchema)
    .output(S3ConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigStorageS3Tags: t.procedure.output(S3TagListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SystemConfigStorageS3Tags: t.procedure
    .input(S3TagCreateRequestSchema)
    .output(S3TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigStorageS3TagsId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(S3TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigStorageS3TagsId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UploadsToken: t.procedure
    .input(
      type({
        token: 'string',
        'fileKey?': FileKeySchema,
        'fileName?': type('string').describe('New file name to store with'),
        'keepShareLinks?': type('boolean').describe(
          'Preserve Download Share Links and point them to the new node.',
        ),
        'resolutionStrategy?': type("'autorename' | 'overwrite' | 'fail'").describe(
          'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
        ),
        'userFileKeyList?': UserFileKeyListSchema,
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UploadsToken: t.procedure
    .input(type({ token: 'string' }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UploadsToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccount: t.procedure
    .input(type({ 'more_info?': 'boolean' }))
    .output(UserAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserAccount: t.procedure
    .input(UpdateUserAccountRequestSchema)
    .output(UserAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountAvatar: t.procedure.output(AvatarSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserAccountAvatar: t.procedure.output(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountAvatar: t.procedure.output(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountCustomer: t.procedure.output(CustomerDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4UserAccountCustomer: t.procedure
    .input(EnableCustomerEncryptionRequestSchema)
    .output(CustomerDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountCustomerKeypair: t.procedure.output(UserKeyPairContainerSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountKeypair: t.procedure
    .input(type({ 'version?': 'string' }))
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserAccountKeypair: t.procedure.input(UserKeyPairContainerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountKeypair: t.procedure.input(type({ 'version?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountKeypairs: t.procedure
    .output(type(UserKeyPairContainerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserAccountKeypairs: t.procedure.input(CreateKeyPairRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountMfa: t.procedure.output(UserMfaStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountMfa: t.procedure.input(type({ emergency_code: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountMfaTotp: t.procedure.output(TotpSetupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserAccountMfaTotp: t.procedure.input(MfaTotpConfirmationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountMfaTotpId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        valid_otp: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserAccountPassword: t.procedure.input(ChangeUserPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserLogout: t.procedure.input(type({ 'everywhere?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserNotificationsConfig: t.procedure.output(NotificationConfigListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4UserNotificationsConfigId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelIds: type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'List of notification channel IDs.\n\nLeave empty to disable notifications.',
          ),
        )
          .array()
          .describe('List of notification channel IDs.\n\nLeave empty to disable notifications.'),
      }),
    )
    .output(NotificationConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserOauthApprovals: t.procedure
    .input(type({ 'sort?': 'string' }))
    .output(type(OAuthApprovalSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthApprovalsClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserOauthAuthorizations: t.procedure
    .input(type({ 'filter?': 'string', 'sort?': 'string' }))
    .output(type(OAuthAuthorizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthAuthorizationsClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthAuthorizationsClientIdAuthorizationId: t.procedure
    .input(
      type({
        client_id: 'string',
        authorization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserProfileAttributes: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserProfileAttributes: t.procedure
    .input(ProfileAttributesRequestSchema)
    .output(ProfileAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserProfileAttributes: t.procedure
    .input(ProfileAttributesRequestSchema)
    .output(ProfileAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserProfileAttributesKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserSubscriptionsDownloadShares: t.procedure
    .input(
      type({
        'filter?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .output(SubscribedDownloadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserSubscriptionsDownloadShares: t.procedure
    .input(UpdateSubscriptionsBulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserSubscriptionsDownloadSharesShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SubscribedDownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsDownloadSharesShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsNodes: t.procedure
    .input(
      type({
        'filter?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .output(SubscribedNodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserSubscriptionsNodes: t.procedure
    .input(UpdateSubscriptionsBulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserSubscriptionsNodesNodeId: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SubscribedNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsNodesNodeId: t.procedure
    .input(
      type({
        node_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsUploadShares: t.procedure
    .input(
      type({
        'filter?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .output(SubscribedUploadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserSubscriptionsUploadShares: t.procedure
    .input(UpdateSubscriptionsBulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserSubscriptionsUploadSharesShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SubscribedUploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsUploadSharesShareId: t.procedure
    .input(
      type({
        share_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Users: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
        'include_attributes?': 'boolean',
        'include_roles?': 'boolean',
        'include_manageable_rooms?': 'boolean',
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Users: t.procedure
    .input(CreateUserRequestSchema)
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserId: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'effective_roles?': 'boolean',
      }),
    )
    .output(UserDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UsersUserId: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'authData?': UserAuthDataUpdateRequestSchema,
        'authMethods?': type(UserAuthMethodSchema)
          .array()
          .describe(
            '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
          ),
        'email?': type('string').describe('Email '),
        'expiration?': ObjectExpirationSchema,
        'firstName?': type('string').describe('User first name'),
        'gender?': type('string').describe(
          '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
        ),
        'isLocked?': type('boolean').describe(
          'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
        ),
        'lastName?': type('string').describe('User last name'),
        'lockStatus?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
        ),
        'mfaConfig?': MfaConfigSchema,
        'phone?': type('string').describe('Phone number'),
        'receiverLanguage?': type('string').describe('IETF language tag'),
        'title?': type('string').describe('&#128679; Deprecated since v4.18.0\n\nJob title'),
        'userName?': type('string').describe('&#128640; Since v4.13.0\n\nUsername'),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UsersUserId: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdGroups: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdLastAdminRooms: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(LastAdminUserRoomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UsersUserIdMfaEmergencyCode: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EmergencyMfaCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdRoles: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdRooms: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(RoomTreeDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdUserAttributes: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'sort?': 'string',
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UsersUserIdUserAttributes: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UsersUserIdUserAttributes: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        items: type(KeyValueEntrySchema).array().describe('List of key-value pairs'),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UsersUserIdUserAttributesKey: t.procedure
    .input(
      type({
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        key: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
