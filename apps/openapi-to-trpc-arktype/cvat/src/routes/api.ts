import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AboutSchema,
  AcceptInvitationReadSchema,
  AccessTokenReadSchema,
  AccessTokenWriteRequestSchema,
  AnnotationGuideReadSchema,
  AnnotationGuideWriteRequestSchema,
  AnnotationTypeEnumSchema,
  AssetReadSchema,
  AttributeComparisonRequestSchema,
  AttributeRequestSchema,
  BasicUserRequestSchema,
  BlankEnumSchema,
  ClientEventsSchema,
  CloudStorageContentSchema,
  CloudStorageReadSchema,
  CommentReadSchema,
  ConsensusMergeCreateRequestSchema,
  ConsensusSettingsSchema,
  CredentialsTypeEnumSchema,
  CvatUsageReasonEnumSchema,
  DataMetaReadSchema,
  DataResponseSchema,
  DatasetFormatsSchema,
  EventRequestSchema,
  EventsEnumSchema,
  EventsSchema,
  FileInfoSchema,
  FrameSelectionMethodSchema,
  FunctionCallSchema,
  InvitationReadSchema,
  IssueReadSchema,
  JobReadSchema,
  JobStageSchema,
  JobValidationLayoutReadSchema,
  JobWriteRequestSchema,
  LabelMappingEntryRequestSchema,
  LabelSchema,
  LabelTypeSchema,
  LabeledDataSchema,
  LabeledImageRequestSchema,
  LabeledIntervalRequestSchema,
  LabeledShapeRequestSchema,
  LabeledTrackRequestSchema,
  LoginSerializerExRequestSchema,
  MembershipReadSchema,
  MetaUserSchema,
  NullEnumSchema,
  OperationStatusSchema,
  OrganizationReadSchema,
  OrganizationWriteRequestSchema,
  PaginatedAccessTokenReadListSchema,
  PaginatedAnnotationConflictListSchema,
  PaginatedCloudStorageReadListSchema,
  PaginatedCommentReadListSchema,
  PaginatedConsensusSettingsListSchema,
  PaginatedInvitationReadListSchema,
  PaginatedIssueReadListSchema,
  PaginatedJobReadListSchema,
  PaginatedLabelListSchema,
  PaginatedMembershipReadListSchema,
  PaginatedMetaUserListSchema,
  PaginatedOrganizationReadListSchema,
  PaginatedProjectReadListSchema,
  PaginatedQualityReportListSchema,
  PaginatedQualityRequirementListItemListSchema,
  PaginatedQualitySettingsListSchema,
  PaginatedRequestListSchema,
  PaginatedTaskReadListSchema,
  PaginatedUserGrowthDataListSchema,
  PaginatedWebhookDeliveryReadListSchema,
  PaginatedWebhookReadListSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedLabelRequestSchema,
  PlannedActivitiesEnumSchema,
  PluginsSchema,
  ProjectReadSchema,
  ProviderTypeEnumSchema,
  QualityPointSizeBaseSchema,
  QualityReportConfusionMatrixSchema,
  QualityReportSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementListItemRequestSchema,
  QualityRequirementRequestSchema,
  QualityRequirementSchema,
  QualitySettingsSchema,
  QualityTargetMetricSchema,
  RegisterSerializerExRequestSchema,
  RegisterSerializerExSchema,
  RequestSchema,
  RestAuthDetailSchema,
  RoleEnumSchema,
  RqIdSchema,
  RqStatusSchema,
  SimilarityMetricEnumSchema,
  SimilarityThresholdPolicyRequestSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  StorageRequestSchema,
  SublabelRequestSchema,
  TaskReadSchema,
  TaskValidationLayoutReadSchema,
  TokenSchema,
  UserGrowthDataSchema,
  ValidationParamsRequestSchema,
  WebhookContentTypeSchema,
  WebhookDeliveryReadSchema,
  WebhookReadSchema,
  WebhookTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAssets: t.procedure.output(AssetReadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAssetsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuthAccessTokens: t.procedure
    .input(
      type({
        'filter?': 'string',
        'name?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'read_only?': 'boolean',
        'search?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedAccessTokenReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAccessTokens: t.procedure
    .input(AccessTokenWriteRequestSchema)
    .output(AccessTokenReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokensId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AccessTokenReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthAccessTokensId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAuthAccessTokensId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe("A free-form name for the token. Doesn't have to be unique"),
        'expiry_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
          ),
        'read_only?': 'boolean',
      }),
    )
    .output(AccessTokenReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokensSelf: t.procedure.output(AccessTokenReadSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthLogin: t.procedure
    .input(LoginSerializerExRequestSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure.output(RestAuthDetailSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthPasswordChange: t.procedure
    .input(PasswordChangeRequestSchema)
    .output(RestAuthDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordReset: t.procedure
    .input(PasswordResetSerializerExRequestSchema)
    .output(RestAuthDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordResetConfirm: t.procedure
    .input(PasswordResetConfirmRequestSchema)
    .output(RestAuthDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthRegister: t.procedure
    .input(RegisterSerializerExRequestSchema)
    .output(RegisterSerializerExSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudstorages: t.procedure
    .input(
      type({
        'credentials_type?':
          "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
        'filter?': 'string',
        'name?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider_type?': "'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'",
        'resource?': 'string',
        'search?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedCloudStorageReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCloudstorages: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        provider_type: ProviderTypeEnumSchema,
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'owner?': BasicUserRequestSchema,
        credentials_type: CredentialsTypeEnumSchema,
        'session_token?': type('string').narrow(
          (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
        ),
        'account_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
        ),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'secret_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'connection_string?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'key_file?': 'File',
        'specific_attributes?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'description?': 'string',
        'manifests?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        ).array(),
      }),
    )
    .output(CloudStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CloudStorageReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCloudstoragesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCloudstoragesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'provider_type?': ProviderTypeEnumSchema,
        'resource?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'owner?': BasicUserRequestSchema,
        'credentials_type?': CredentialsTypeEnumSchema,
        'session_token?': type('string').narrow(
          (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
        ),
        'account_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
        ),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'secret_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'connection_string?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'key_file?': 'File',
        'specific_attributes?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'description?': 'string',
        'manifests?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        ).array(),
      }),
    )
    .output(CloudStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdActions: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdContentV2: t.procedure
    .input(
      type({
        id: 'number.integer',
        'manifest_path?': 'string',
        'next_token?': 'string',
        'page_size?': 'number.integer',
        'prefix?': 'string',
      }),
    )
    .output(CloudStorageContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdPreview: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudstoragesIdStatus: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type("'AVAILABLE' | 'NOT_FOUND' | 'FORBIDDEN'"))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      type({
        'filter?': 'string',
        'frame_id?': 'number.integer',
        'issue_id?': 'number.integer',
        'job_id?': 'number.integer',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedCommentReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiComments: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        issue: 'number.integer',
        'message?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CommentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CommentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCommentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'message?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CommentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsensusMerges: t.procedure
    .input(ConsensusMergeCreateRequestSchema)
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettings: t.procedure
    .input(
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'sort?': 'string',
        'task_id?': 'number.integer',
      }),
    )
    .output(PaginatedConsensusSettingsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettingsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ConsensusSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsensusSettingsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'iou_threshold?': type('number >= 0 & number <= 1').describe(
          'Pairwise annotation matching IoU threshold',
        ),
      }),
    )
    .output(ConsensusSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      type({
        'action?': "'download'",
        'filename?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_id?': 'number.integer',
        'org_id?': 'number.integer',
        'project_id?': 'number.integer',
        'query_id?': 'string',
        'task_id?': 'number.integer',
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        'events?': type(EventRequestSchema).array(),
        'previous_event?': type(EventRequestSchema).or('null'),
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ClientEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsExport: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_id?': 'number.integer',
        'location?': "'cloud_storage' | 'local'",
        'org_id?': 'number.integer',
        'project_id?': 'number.integer',
        'task_id?': 'number.integer',
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': 'number.integer',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowth: t.procedure
    .input(
      type({
        'filter?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(PaginatedUserGrowthDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowthId: t.procedure
    .input(type({ id: 'string' }))
    .output(UserGrowthDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGrowthId: t.procedure
    .input(
      type({
        id: 'string',
        'github_prompt_shown?': 'boolean',
        'github_prompt_support_clicked?': 'boolean',
        'promotion_notifications_allowed?': 'boolean',
      }),
    )
    .output(UserGrowthDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGuides: t.procedure
    .input(AnnotationGuideWriteRequestSchema)
    .output(AnnotationGuideReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGuidesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AnnotationGuideReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGuidesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiGuidesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'task_id?': 'number.integer | null',
        'project_id?': 'number.integer | null',
        'markdown?': 'string',
      }),
    )
    .output(AnnotationGuideReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitations: t.procedure
    .input(
      type({
        'accepted?': 'boolean',
        'filter?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
        'user_id?': 'number.integer',
      }),
    )
    .output(PaginatedInvitationReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitations: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        role: RoleEnumSchema,
        email: type('string.email').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(InvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitationsKey: t.procedure
    .input(type({ key: 'string' }))
    .output(InvitationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvitationsKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInvitationsKeyAccept: t.procedure
    .input(type({ key: 'string' }))
    .output(AcceptInvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitationsKeyDecline: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInvitationsKeyResend: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIssues: t.procedure
    .input(
      type({
        'assignee?': 'string',
        'filter?': 'string',
        'frame_id?': 'number.integer',
        'job_id?': 'number.integer',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'resolved?': 'boolean',
        'search?': 'string',
        'sort?': 'string',
        'task_id?': 'number.integer',
      }),
    )
    .output(PaginatedIssueReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIssues: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        frame: 'number.integer >= 0 & number.integer <= 2147483647',
        position: 'number[]',
        job: 'number.integer',
        'assignee?': 'number.integer | null',
        message: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'resolved?': 'boolean',
      }),
    )
    .output(IssueReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIssuesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(IssueReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIssuesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiIssuesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'position?': 'number[]',
        'assignee?': 'number.integer | null',
        'resolved?': 'boolean',
      }),
    )
    .output(IssueReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      type({
        'assignee?': 'string',
        'dimension?': "'1d' | '2d' | '3d'",
        'filter?': 'string',
        'media_type?': "'image' | 'point_cloud' | 'audio'",
        'mode?': "'annotation' | 'interpolation'",
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'parent_job_id?': 'number.integer',
        'project_id?': 'number.integer',
        'project_name?': 'string',
        'search?': 'string',
        'sort?': 'string',
        'stage?': "'annotation' | 'validation' | 'acceptance'",
        'state?': "'new' | 'in progress' | 'completed' | 'rejected'",
        'task_id?': 'number.integer',
        'task_name?': 'string',
        'type?': "'annotation' | 'ground_truth' | 'replica'",
      }),
    )
    .output(PaginatedJobReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobs: t.procedure
    .input(JobWriteRequestSchema)
    .output(JobReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(JobReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiJobsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'assignee?': 'number.integer | null',
        'stage?': JobStageSchema,
        'state?': OperationStatusSchema,
      }),
    )
    .output(JobReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdAnnotations: t.procedure
    .input(
      type({
        'action?': 'string',
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'format?': 'string',
        id: 'number.integer',
        'location?': "'cloud_storage' | 'local'",
      }),
    )
    .output(LabeledDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiJobsIdAnnotations: t.procedure
    .input(
      type({
        id: 'number.integer',
        'version?': 'number.integer',
        'tags?': type(LabeledImageRequestSchema).array(),
        'shapes?': type(LabeledShapeRequestSchema).array(),
        'tracks?': type(LabeledTrackRequestSchema).array(),
        'intervals?': type(LabeledIntervalRequestSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdAnnotations: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'format?': 'string',
        id: 'number.integer',
        'import_mode?': "'append' | 'replace'",
        'location?': "'cloud_storage' | 'local'",
        'use_default_location?': 'boolean',
        annotation_file: 'File',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsIdAnnotations: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiJobsIdAnnotations: t.procedure
    .input(
      type({
        action: "'create' | 'delete' | 'update'",
        id: 'number.integer',
        'version?': 'number.integer',
        'tags?': type(LabeledImageRequestSchema).array(),
        'shapes?': type(LabeledShapeRequestSchema).array(),
        'tracks?': type(LabeledTrackRequestSchema).array(),
        'intervals?': type(LabeledIntervalRequestSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdData: t.procedure
    .input(
      type({
        id: 'number.integer',
        'index?': 'number.integer',
        'number?': 'number.integer',
        'quality?': "'compressed' | 'original'",
        type: "'chunk' | 'context_image' | 'frame'",
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdDataMeta: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(DataMetaReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdDataMeta: t.procedure
    .input(type({ id: 'number.integer', 'deleted_frames?': 'number.integer >= 0[]' }))
    .output(DataMetaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdDatasetExport: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        format: 'string',
        id: 'number.integer',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': 'boolean',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdPreview: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJobsIdValidationLayout: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(JobValidationLayoutReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdValidationLayout: t.procedure
    .input(
      type({
        id: 'number.integer',
        'frame_selection_method?': FrameSelectionMethodSchema.describe(
          'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
        ),
        'honeypot_real_frames?': type('number.integer >= 0[]').describe(
          'The list of frame ids. Applicable only to the "manual" frame selection method\n',
        ),
      }),
    )
    .output(JobValidationLayoutReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabels: t.procedure
    .input(
      type({
        'color?': 'string',
        'filter?': 'string',
        'job_id?': 'number.integer',
        'name?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'parent?': 'string',
        'parent_id?': 'number.integer',
        'project_id?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
        'task_id?': 'number.integer',
        'type?':
          "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
      }),
    )
    .output(PaginatedLabelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabelsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabelsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiLabelsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'color?': type('string').describe(
          'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
        ),
        'attributes?': type(AttributeRequestSchema)
          .array()
          .describe(
            'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
          ),
        'deleted?': type('boolean').describe(
          'Delete the label. Only applicable in the PATCH methods of a project or a task.',
        ),
        'type?': LabelTypeSchema.describe(
          'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
        ),
        'svg?': 'string',
        'sublabels?': type(SublabelRequestSchema).array(),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaFunctions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLambdaFunctionsFuncId: t.procedure
    .input(type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaFunctionsFuncId: t.procedure
    .input(
      type({
        func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/),
        'job?': 'number.integer',
        'task?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequests: t.procedure.output(type(FunctionCallSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLambdaRequests: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        function: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the function to execute'),
        task: type('number.integer').describe('The id of the task to be annotated'),
        'job?': type('number.integer').describe('The id of the job to be annotated'),
        'max_distance?': 'number.integer',
        'threshold?': 'number',
        'cleanup?': type('boolean').describe('Whether existing annotations should be removed'),
        'convMaskToPoly?': type('boolean').describe('Deprecated; use conv_mask_to_poly instead'),
        'conv_mask_to_poly?': type('boolean').describe('Convert mask shapes to polygons'),
        'mapping?': type({ '[string]': LabelMappingEntryRequestSchema }).describe(
          'Label mapping from the model to the task labels',
        ),
        'roi?': type('number.integer[]')
          .and(type('unknown[] == 4'))
          .describe('Region of interest as [xtl, ytl, xbr, ybr]'),
      }),
    )
    .output(FunctionCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequestsId: t.procedure
    .input(type({ id: 'string' }))
    .output(FunctionCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaRequestsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMemberships: t.procedure
    .input(
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'role?': "'worker' | 'supervisor' | 'maintainer' | 'owner'",
        'search?': 'string',
        'sort?': 'string',
        'user?': 'string',
      }),
    )
    .output(PaginatedMembershipReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembershipsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MembershipReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMembershipsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiMembershipsId: t.procedure
    .input(type({ id: 'number.integer', 'role?': RoleEnumSchema }))
    .output(MembershipReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      type({
        'filter?': 'string',
        'name?': 'string',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'slug?': 'string',
        'sort?': 'string',
      }),
    )
    .output(PaginatedOrganizationReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure
    .input(OrganizationWriteRequestSchema)
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(OrganizationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiOrganizationsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'slug?': type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'description?': 'string',
        'contact?': 'unknown',
      }),
    )
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjects: t.procedure
    .input(
      type({
        'assignee?': 'string',
        'filter?': 'string',
        'name?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
        'status?': "'annotation' | 'validation' | 'completed'",
      }),
    )
    .output(PaginatedProjectReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjects: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'labels?': type(PatchedLabelRequestSchema).array(),
        'owner_id?': 'number.integer | null',
        'assignee_id?': 'number.integer | null',
        'bug_tracker?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'target_storage?': StorageRequestSchema,
        'source_storage?': StorageRequestSchema,
      }),
    )
    .output(ProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProjectReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProjectsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiProjectsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'labels?': type(PatchedLabelRequestSchema).array(),
        'owner_id?': 'number.integer | null',
        'assignee_id?': 'number.integer | null',
        'bug_tracker?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'target_storage?': StorageRequestSchema,
        'source_storage?': StorageRequestSchema,
        'organization_id?': 'number.integer | null',
      }),
    )
    .output(ProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdBackupExport: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        id: 'number.integer',
        'lightweight?': 'boolean',
        'location?': "'cloud_storage' | 'local'",
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDataset: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'format?': 'string',
        id: 'number.integer',
        'location?': "'cloud_storage' | 'local'",
        dataset_file: 'File',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDatasetExport: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        format: 'string',
        id: 'number.integer',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': 'boolean',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsIdPreview: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProjectsBackup: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'location?': "'cloud_storage' | 'local'",
        'org?': 'string',
        'org_id?': 'number.integer',
        project_file: 'File',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityConflicts: t.procedure
    .input(
      type({
        'filter?': 'string',
        'frame?': 'number.integer',
        'job_id?': 'number.integer',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'project_id?': 'number.integer',
        'report_id?': 'number.integer',
        'severity?': "'error'",
        'sort?': 'string',
        'task_id?': 'number.integer',
        'type?':
          "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
      }),
    )
    .output(PaginatedAnnotationConflictListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReports: t.procedure
    .input(
      type({
        'filter?': 'string',
        'include_legacy?': 'boolean',
        'job_id?': 'number.integer',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'parent_id?': 'number.integer',
        'project_id?': 'number.integer',
        'sort?': 'string',
        'target?': "'job' | 'project' | 'task'",
        'task_id?': 'number.integer',
      }),
    )
    .output(PaginatedQualityReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualityReports: t.procedure
    .input(
      type({ 'rq_id?': 'string', 'task_id?': 'number.integer', 'project_id?': 'number.integer' }),
    )
    .output(QualityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(QualityReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusion: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusionMatrix: t.procedure
    .input(
      type({ 'format?': "'csv' | 'json'", id: 'number.integer', requirement: 'number.integer' }),
    )
    .output(QualityReportConfusionMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdData: t.procedure
    .input(type({ 'format?': "'json'", id: 'number.integer' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettings: t.procedure
    .input(
      type({
        'filter?': 'string',
        'inherit?': 'boolean',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'parent_type?': "'project' | 'task'",
        'project_id?': 'number.integer',
        'sort?': 'string',
        'task_id?': 'number.integer',
      }),
    )
    .output(PaginatedQualitySettingsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(QualitySettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'job_filter?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
          ),
        'inherit?': type('boolean').describe(
          'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
        ),
        'max_validations_per_job?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
        ),
        'requirements?': type(QualityRequirementListItemRequestSchema).array(),
      }),
    )
    .output(QualitySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'job_filter?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
          ),
        'inherit?': type('boolean').describe(
          'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
        ),
        'max_validations_per_job?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
        ),
        'requirements?': type(QualityRequirementListItemRequestSchema).array(),
      }),
    )
    .output(QualitySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirements: t.procedure
    .input(
      type({
        'annotation_type?':
          "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
        'enabled?': 'boolean',
        'filter?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'project_id?': 'number.integer',
        'settings_id?': 'number.integer',
        'sort?': 'string',
        'task_id?': 'number.integer',
      }),
    )
    .output(PaginatedQualityRequirementListItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirements: t.procedure
    .input(QualityRequirementRequestSchema)
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirementsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(QualityRequirementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsRequirementsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'settings_id?': 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'enabled?': 'boolean',
        'annotation_type?': type(
          type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
          .or('null')
          .describe(
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          ),
        'required_score?': type('number >= 0 & number <= 1 | null').describe(
          'Defines the minimal quality requirements in terms of the selected target metric.',
        ),
        'parent_requirement?': type('number.integer | null').describe(
          'The parent requirement. Child requirements inherit comparison settings from it.',
        ),
        'similarity_metric?': type(
          type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        )
          .or('null')
          .describe(
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          ),
        'iou_threshold?': type(
          type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
        )
          .or('null')
          .describe(
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          ),
        'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        ),
        'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        ),
        'boundary_f_tolerance?': type('number >= 0 | null').describe(
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        ),
        'point_size?': type('number >= 0 & number <= 1 | null').describe(
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        ),
        'point_size_base?': type(
          type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        )
          .or('null')
          .describe(
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          ),
        'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        ),
        'match_orientation?': type('boolean | null').describe(
          'Enables or disables polyline orientation comparison',
        ),
        'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        ),
        'match_groups?': type('boolean | null').describe(
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        ),
        'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        ),
        'check_covered_annotations?': type('boolean | null').describe(
          'Check for partially-covered annotations, useful in segmentation tasks\n',
        ),
        'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        ),
        'panoptic_comparison?': type('boolean | null').describe(
          'Use only the visible part of the masks and polygons in comparisons\n',
        ),
        'attribute_comparison?': type(AttributeComparisonRequestSchema)
          .or('null')
          .describe(
            'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
          ),
      }),
    )
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiQualitySettingsRequirementsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsRequirementsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'settings_id?': 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'enabled?': 'boolean',
        'annotation_type?': type(
          type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
          .or('null')
          .describe(
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          ),
        'required_score?': type('number >= 0 & number <= 1 | null').describe(
          'Defines the minimal quality requirements in terms of the selected target metric.',
        ),
        'parent_requirement?': type('number.integer | null').describe(
          'The parent requirement. Child requirements inherit comparison settings from it.',
        ),
        'similarity_metric?': type(
          type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        )
          .or('null')
          .describe(
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          ),
        'iou_threshold?': type(
          type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
        )
          .or('null')
          .describe(
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          ),
        'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        ),
        'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        ),
        'boundary_f_tolerance?': type('number >= 0 | null').describe(
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        ),
        'point_size?': type('number >= 0 & number <= 1 | null').describe(
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        ),
        'point_size_base?': type(
          type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        )
          .or('null')
          .describe(
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          ),
        'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        ),
        'match_orientation?': type('boolean | null').describe(
          'Enables or disables polyline orientation comparison',
        ),
        'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        ),
        'match_groups?': type('boolean | null').describe(
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        ),
        'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        ),
        'check_covered_annotations?': type('boolean | null').describe(
          'Check for partially-covered annotations, useful in segmentation tasks\n',
        ),
        'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        ),
        'panoptic_comparison?': type('boolean | null').describe(
          'Use only the visible part of the masks and polygons in comparisons\n',
        ),
        'attribute_comparison?': type(AttributeComparisonRequestSchema)
          .or('null')
          .describe(
            'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
          ),
      }),
    )
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirementsBulk: t.procedure
    .input(QualityRequirementBulkCreateRequestSchema)
    .output(type(QualityRequirementSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequests: t.procedure
    .input(
      type({
        'action?': 'string',
        'filter?': 'string',
        'format?': 'string',
        'job_id?': 'number.integer',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'project_id?': 'number.integer',
        'sort?': 'string',
        'status?': "'queued' | 'started' | 'failed' | 'finished'",
        'subresource?': 'string',
        'target?': 'string',
        'task_id?': 'number.integer',
      }),
    )
    .output(PaginatedRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRequestsIdCancel: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSchema: t.procedure
    .input(
      type({
        'lang?': type.enumerated(
          'af',
          'ar',
          'ar-dz',
          'ast',
          'az',
          'be',
          'bg',
          'bn',
          'br',
          'bs',
          'ca',
          'ckb',
          'cs',
          'cy',
          'da',
          'de',
          'dsb',
          'el',
          'en',
          'en-au',
          'en-gb',
          'eo',
          'es',
          'es-ar',
          'es-co',
          'es-mx',
          'es-ni',
          'es-ve',
          'et',
          'eu',
          'fa',
          'fi',
          'fr',
          'fy',
          'ga',
          'gd',
          'gl',
          'he',
          'hi',
          'hr',
          'hsb',
          'hu',
          'hy',
          'ia',
          'id',
          'ig',
          'io',
          'is',
          'it',
          'ja',
          'ka',
          'kab',
          'kk',
          'km',
          'kn',
          'ko',
          'ky',
          'lb',
          'lt',
          'lv',
          'mk',
          'ml',
          'mn',
          'mr',
          'ms',
          'my',
          'nb',
          'ne',
          'nl',
          'nn',
          'os',
          'pa',
          'pl',
          'pt',
          'pt-br',
          'ro',
          'ru',
          'sk',
          'sl',
          'sq',
          'sr',
          'sr-latn',
          'sv',
          'sw',
          'ta',
          'te',
          'tg',
          'th',
          'tk',
          'tr',
          'tt',
          'udm',
          'ug',
          'uk',
          'ur',
          'uz',
          'vi',
          'zh-hans',
          'zh-hant',
        ),
        'scheme?': "'json' | 'yaml'",
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerAbout: t.procedure.output(AboutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerAnnotationFormats: t.procedure.output(DatasetFormatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerPlugins: t.procedure.output(PluginsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerShare: t.procedure
    .input(type({ 'directory?': 'string', 'search?': 'string' }))
    .output(type(FileInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      type({
        'assignee?': 'string',
        'dimension?': "'1d' | '2d' | '3d'",
        'filter?': 'string',
        'media_type?': "'image' | 'point_cloud' | 'audio'",
        'mode?': "'annotation' | 'interpolation'",
        'name?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'project_id?': 'number.integer',
        'project_name?': 'string',
        'search?': 'string',
        'sort?': 'string',
        'status?': "'annotation' | 'validation' | 'completed'",
        'subset?': 'string',
        'tracker_link?': 'string',
        'validation_mode?': "'gt' | 'gt_pool'",
      }),
    )
    .output(PaginatedTaskReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'project_id?': 'number.integer | null',
        'owner_id?': 'number.integer | null',
        'assignee_id?': 'number.integer | null',
        'bug_tracker?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'overlap?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'segment_size?': 'number.integer >= 0 & number.integer <= 2147483647',
        'labels?': type(PatchedLabelRequestSchema).array(),
        'subset?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'target_storage?': StorageRequestSchema,
        'source_storage?': StorageRequestSchema,
        'initial_replicas?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'The number of replica jobs for each annotation job. Configured at task creation',
        ),
        'consensus_replicas?': type('number.integer >= 0').describe(
          "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
        ),
      }),
    )
    .output(TaskReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TaskReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiTasksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'project_id?': 'number.integer | null',
        'owner_id?': 'number.integer | null',
        'assignee_id?': 'number.integer | null',
        'bug_tracker?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'labels?': type(PatchedLabelRequestSchema).array(),
        'subset?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'target_storage?': StorageRequestSchema,
        'source_storage?': StorageRequestSchema,
        'organization_id?': 'number.integer | null',
      }),
    )
    .output(TaskReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdAnnotations: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(LabeledDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksIdAnnotations: t.procedure
    .input(
      type({
        id: 'number.integer',
        'version?': 'number.integer',
        'tags?': type(LabeledImageRequestSchema).array(),
        'shapes?': type(LabeledShapeRequestSchema).array(),
        'tracks?': type(LabeledTrackRequestSchema).array(),
        'intervals?': type(LabeledIntervalRequestSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdAnnotations: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'format?': 'string',
        id: 'number.integer',
        'import_mode?': "'append' | 'replace'",
        'location?': "'cloud_storage' | 'local'",
        'use_default_location?': 'boolean',
        annotation_file: 'File',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksIdAnnotations: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiTasksIdAnnotations: t.procedure
    .input(
      type({
        action: "'create' | 'delete' | 'update'",
        id: 'number.integer',
        'version?': 'number.integer',
        'tags?': type(LabeledImageRequestSchema).array(),
        'shapes?': type(LabeledShapeRequestSchema).array(),
        'tracks?': type(LabeledTrackRequestSchema).array(),
        'intervals?': type(LabeledIntervalRequestSchema).array(),
      }),
    )
    .output(LabeledDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdBackupExport: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        id: 'number.integer',
        'lightweight?': 'boolean',
        'location?': "'cloud_storage' | 'local'",
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdData: t.procedure
    .input(
      type({
        id: 'number.integer',
        'number?': 'number.integer',
        'quality?': "'compressed' | 'original'",
        type: "'chunk' | 'context_image' | 'frame'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdData: t.procedure
    .input(
      type({
        id: 'number.integer',
        'chunk_size?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Maximum number of frames per chunk',
        ),
        'image_quality?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Image quality to use during annotation, required for image and video-based tasks',
        ),
        'start_frame?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'First frame index',
        ),
        'stop_frame?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Last frame index',
        ),
        'frame_filter?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Frame filter. The only supported syntax is: 'step=N'"),
        'client_files?': type('File[]').describe(
          '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
        'server_files?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .array()
          .describe(
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'remote_files?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .array()
          .describe(
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'use_zip_chunks?': type('boolean').describe(
          'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        ),
        'server_files_exclude?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .array()
          .describe(
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
          ),
        'cloud_storage_id?': type('number.integer | null').describe(
          'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
        ),
        'use_cache?': type('boolean').describe(
          'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        ),
        'copy_data?': type('boolean').describe(
          'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        ),
        'storage_method?': StorageMethodSchema,
        'sorting_method?': SortingMethodSchema,
        'filename_pattern?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
          ),
        'job_file_mapping?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        )
          .array()
          .describe(
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          ),
        'upload_file_order?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .array()
          .describe(
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          ),
        'validation_params?': type(ValidationParamsRequestSchema).or('null'),
      }),
    )
    .output(DataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdDataMeta: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(DataMetaReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdDataMeta: t.procedure
    .input(
      type({
        id: 'number.integer',
        'deleted_frames?': 'number.integer >= 0[]',
        'cloud_storage_id?': 'number.integer | null',
      }),
    )
    .output(DataMetaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdDatasetExport: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        format: 'string',
        id: 'number.integer',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': 'boolean',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdPreview: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTasksIdStatus: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RqStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdValidationLayout: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TaskValidationLayoutReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdValidationLayout: t.procedure
    .input(
      type({
        id: 'number.integer',
        'disabled_frames?': type('number.integer >= 0[]').describe(
          'The list of frame ids to be excluded from validation\n',
        ),
        'frame_selection_method?': FrameSelectionMethodSchema.describe(
          'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
        ),
        'honeypot_real_frames?': type('number.integer >= 0[]').describe(
          'The list of frame ids. Applicable only to the "manual" frame selection method\n',
        ),
      }),
    )
    .output(TaskValidationLayoutReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksBackup: t.procedure
    .input(
      type({
        'cloud_storage_id?': 'number.integer',
        'filename?': 'string',
        'location?': "'cloud_storage' | 'local'",
        'org?': 'string',
        'org_id?': 'number.integer',
        task_file: 'File',
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      type({
        'filter?': 'string',
        'first_name?': 'string',
        'is_active?': 'boolean',
        'last_name?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
        'username?': 'string',
      }),
    )
    .output(PaginatedMetaUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(type({ id: 'number.integer', 'org?': 'string', 'org_id?': 'number.integer' }))
    .output(MetaUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'username?': type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'groups?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'is_staff?': type('boolean').describe(
          'Designates whether the user can log into this admin site.',
        ),
        'is_superuser?': type('boolean').describe(
          'Designates that this user has all permissions without explicitly assigning them.',
        ),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'cvat_usage_reason?': type(CvatUsageReasonEnumSchema)
          .or(BlankEnumSchema)
          .describe(
            'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
          ),
        'primary_role?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A predefined role code or custom role text.'),
        'planned_activities?': type(type(PlannedActivitiesEnumSchema).array())
          .and(type('unknown[] <= 6'))
          .describe('Predefined activity codes selected by the user.'),
        'data_types?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] <= 6'))
          .describe('Predefined data type codes and optionally one custom value.'),
        'discovery_source?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A predefined discovery source code or custom text.'),
      }),
    )
    .output(MetaUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSelf: t.procedure.output(MetaUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiWebhooks: t.procedure
    .input(
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': 'number.integer',
        'owner?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'project_id?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
        'target_url?': 'string',
        'type?': "'organization' | 'project' | 'server'",
      }),
    )
    .output(PaginatedWebhookReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooks: t.procedure
    .input(
      type({
        'org?': 'string',
        'org_id?': 'number.integer',
        target_url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        type: WebhookTypeSchema,
        'content_type?': WebhookContentTypeSchema,
        'secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'is_active?': 'boolean',
        'enable_ssl?': 'boolean',
        'project_id?': 'number.integer | null',
        events: type(EventsEnumSchema).array(),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WebhookReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhooksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        target_url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        type: WebhookTypeSchema,
        'content_type?': WebhookContentTypeSchema,
        'secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'is_active?': 'boolean',
        'enable_ssl?': 'boolean',
        'project_id?': 'number.integer | null',
        events: type(EventsEnumSchema).array(),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiWebhooksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'target_url?': type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'content_type?': WebhookContentTypeSchema,
        'secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'is_active?': 'boolean',
        'enable_ssl?': 'boolean',
        'events?': type(EventsEnumSchema).array(),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveries: t.procedure
    .input(
      type({ id: 'number.integer', 'page?': 'number.integer', 'page_size?': 'number.integer' }),
    )
    .output(PaginatedWebhookDeliveryReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveriesDeliveryId: t.procedure
    .input(type({ delivery_id: type('string').and(/^\d+$/), id: 'number.integer' }))
    .output(WebhookDeliveryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdDeliveriesDeliveryIdRedelivery: t.procedure
    .input(type({ delivery_id: type('string').and(/^\d+$/), id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdPing: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WebhookDeliveryReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksEvents: t.procedure
    .input(type({ 'type?': "'all' | 'organization' | 'project' | 'server'" }))
    .output(EventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
