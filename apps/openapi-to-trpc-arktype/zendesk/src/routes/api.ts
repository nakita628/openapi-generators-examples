import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessRuleConditionSchema,
  AccessRuleDefinitionsResponseSchema,
  AccessRuleResponseSchema,
  AccessRulesResponseSchema,
  AccountSettingsResponseSchema,
  AccountSettingsUpdateRequestSchema,
  ActivitiesCountResponseSchema,
  ActivitiesResponseSchema,
  ActivityResponseSchema,
  AdHocUserMigrationResponseSchema,
  ApiTokenResponseSchema,
  ApiTokensResponseSchema,
  ApprovalClarificationFlowMessagesShowResponseSchema,
  ApprovalRequestCreateRequestSchema,
  ApprovalRequestCreateResponseSchema,
  ApprovalRequestShowResponseSchema,
  ApprovalRequestsListResponseSchema,
  ApprovalWorkflowInstanceWithdrawResponseSchema,
  AttachmentResponseSchema,
  AttachmentUpdateInputSchema,
  AttachmentUploadResponseSchema,
  AuditLogResponseSchema,
  AuditLogsResponseSchema,
  AutomationRequestSchema,
  AutomationResponseSchema,
  AutomationUpdateInputSchema,
  AutomationsResponseSchema,
  AutomationsUpdateManyRequestSchema,
  AvailableAgentsResponseSchema,
  BatchJobRequestSchema,
  BatchJobResponseSchema,
  BookmarkCreateRequestSchema,
  BookmarkResponseSchema,
  BookmarksResponseSchema,
  BrandAgentCreateRequestSchema,
  BrandAgentResponseSchema,
  BrandAgentsResponseSchema,
  BrandCreateRequestSchema,
  BrandObjectSchema,
  BrandResponseSchema,
  BrandUserMigrationDirectionSchema,
  BrandUserMigrationInconsistenciesResponseSchema,
  BrandUserMigrationPreviewResponseSchema,
  BrandUserMigrationResponseSchema,
  BrandUserMigrationResultResponseSchema,
  BrandUserMigrationUsersResponseSchema,
  BrandUserMigrationsResponseSchema,
  BrandsResponseSchema,
  BulkCreateGroupMembershipsRequestSchema,
  BulkSkillBasedRoutingAttributeValuesRequestSchema,
  BulkUpdateDefaultCustomStatusRequestSchema,
  BulkUpdateDefaultCustomStatusResponseSchema,
  ChannelFrameworkPushResultsResponseSchema,
  ComplianceDeletionStatusesResponseSchema,
  ConversationLogResponseSchema,
  CountOrganizationResponseSchema,
  CountResponseSchema,
  CountryObjectSchema,
  CreateApiTokenRequestSchema,
  CreateGroupMembershipRequestSchema,
  CreateGroupRequestSchema,
  CreateManyOrganizationsRequestSchema,
  CreateOrUpdateOrganizationRequestSchema,
  CreateOrganizationRequestSchema,
  CurrentUserResponseSchema,
  CursorBasedExportIncrementalTicketsResponseSchema,
  CursorBasedExportIncrementalUsersResponseSchema,
  CustomFieldOptionResponseSchema,
  CustomFieldOptionsResponseSchema,
  CustomObjectFieldResponseSchema,
  CustomObjectFieldSchema,
  CustomObjectFieldUpdateInputSchema,
  CustomObjectFieldsResponseSchema,
  CustomObjectLimitsResponseSchema,
  CustomObjectRecordAttachmentResponseSchema,
  CustomObjectRecordAttachmentsResponseSchema,
  CustomObjectRecordResponseSchema,
  CustomObjectRecordSchema,
  CustomObjectRecordUpdateInputSchema,
  CustomObjectRecordsFilteredSearchRequestBasicSchema,
  CustomObjectRecordsFilteredSearchRequestComplexSchema,
  CustomObjectRecordsJobsResponseSchema,
  CustomObjectRecordsResponseSchema,
  CustomObjectResponseSchema,
  CustomObjectUpdateInputSchema,
  CustomObjectsCreateRequestSchema,
  CustomObjectsResponseSchema,
  CustomRoleResponseSchema,
  CustomRolesResponseSchema,
  CustomStatusCreateRequestSchema,
  CustomStatusResponseSchema,
  CustomStatusUpdateInputSchema,
  CustomStatusesResponseSchema,
  DefinitionsResponseSchema,
  DeletedUserResponseSchema,
  DeletedUsersResponseSchema,
  DeletionScheduleSchema,
  DynamicContentRequestSchema,
  DynamicContentResponseSchema,
  DynamicContentUpdateInputSchema,
  DynamicContentVariantBulkUpdateItemSchema,
  DynamicContentVariantInputSchema,
  DynamicContentVariantResponseSchema,
  DynamicContentVariantUpdateInputSchema,
  DynamicContentVariantsResponseSchema,
  DynamicContentsResponseSchema,
  EmailNotificationResponseSchema,
  EmailNotificationsResponseSchema,
  EmailSettingsResponseSchema,
  EndUserIdentityCreateInputSchema,
  ExportIncrementalOrganizationsResponseSchema,
  ExportIncrementalTicketEventsResponseSchema,
  GlobalClientResponseSchema,
  GlobalClientsResponseSchema,
  GlobalClientsTokenSummaryResponseSchema,
  GroupMembershipResponseSchema,
  GroupMembershipsResponseSchema,
  GroupResponseSchema,
  GroupSLAPoliciesResponseSchema,
  GroupSLAPolicyFilterDefinitionResponseSchema,
  GroupSLAPolicyReorderRequestSchema,
  GroupSLAPolicyRequestSchema,
  GroupSLAPolicyResponseSchema,
  GroupSLAPolicyUpdateInputSchema,
  GroupsCountObjectSchema,
  GroupsResponseSchema,
  HostMappingObjectSchema,
  IncrementalCustomObjectRecordsResponseSchema,
  IncrementalSkillBasedRoutingSchema,
  ItamAssetBulkJobRequestSchema,
  ItamAssetBulkJobResponseSchema,
  ItamAssetCreateRequestSchema,
  ItamAssetFieldGlobalCreateRequestSchema,
  ItamAssetFieldResponseSchema,
  ItamAssetFieldSchema,
  ItamAssetFieldsResponseSchema,
  ItamAssetFilteredSearchRequestBasicSchema,
  ItamAssetFilteredSearchRequestComplexSchema,
  ItamAssetLocationCreateRequestSchema,
  ItamAssetLocationResponseSchema,
  ItamAssetLocationsResponseSchema,
  ItamAssetResponseSchema,
  ItamAssetStatusCreateRequestSchema,
  ItamAssetStatusResponseSchema,
  ItamAssetStatusesResponseSchema,
  ItamAssetTypeCreateRequestSchema,
  ItamAssetTypeFieldsResponseSchema,
  ItamAssetTypeResponseSchema,
  ItamAssetTypesResponseSchema,
  ItamAssetsResponseSchema,
  JobStatusResponseSchema,
  JobStatusesResponseSchema,
  ListDeletedTicketsResponseSchema,
  ListTicketCollaboratorsResponseSchema,
  ListTicketEmailCCsResponseSchema,
  ListTicketFollowersResponseSchema,
  ListTicketIncidentsResponseSchema,
  ListTicketProblemsResponseSchema,
  LocaleResponseSchema,
  LocalesResponseSchema,
  MacroApplyTicketResponseSchema,
  MacroAttachmentResponseSchema,
  MacroAttachmentsResponseSchema,
  MacroCategoriesResponseSchema,
  MacroInputSchema,
  MacroObjectSchema,
  MacroResponseSchema,
  MacroUpdateManyInputSchema,
  MacrosResponseSchema,
  ManySkillBasedRoutingAttributeValuesResponseSchema,
  MostUsedMacrosResponseSchema,
  OAuthClientsResponseSchema,
  OAuthTokenResponseSchema,
  OAuthTokensDeleteManyRequestSchema,
  OAuthTokensResponseSchema,
  OauthClientResponseSchema,
  ObjectTriggerBulkUpdateItemSchema,
  ObjectTriggerDefinitionResponseSchema,
  ObjectTriggerObjectSchema,
  ObjectTriggerResponseSchema,
  ObjectTriggerUpdateObjectSchema,
  ObjectTriggersResponseSchema,
  OrganizationBatchUpdateRequestSchema,
  OrganizationBulkUpdateRequestSchema,
  OrganizationFieldRequestSchema,
  OrganizationFieldResponseSchema,
  OrganizationFieldUpdateInputSchema,
  OrganizationFieldsReorderRequestSchema,
  OrganizationFieldsResponseSchema,
  OrganizationMembershipCreateManyRequestSchema,
  OrganizationMembershipRequestSchema,
  OrganizationMembershipResponseSchema,
  OrganizationMembershipsResponseSchema,
  OrganizationMergeListResponseSchema,
  OrganizationMergeResponseSchema,
  OrganizationResponseSchema,
  OrganizationSubscriptionCreateRequestSchema,
  OrganizationSubscriptionResponseSchema,
  OrganizationSubscriptionsResponseSchema,
  OrganizationUpdateInputSchema,
  OrganizationsRelatedResponseSchema,
  OrganizationsResponseSchema,
  PaginationSchema,
  ParentTicketTasksResponseSchema,
  PermissionActionSchema,
  PermissionPoliciesResponseSchema,
  PermissionPolicyResponseSchema,
  PushNotificationDevicesRequestSchema,
  QueueRequestSchema,
  QueueResponseSchema,
  QueueUpdateInputSchema,
  QueuesReorderRequestSchema,
  QueuesResponseSchema,
  RecoverSuspendedTicketResponseSchema,
  RecoverSuspendedTicketsResponseSchema,
  RelationshipFilterDefinitionResponseSchema,
  RemoteAuthenticationsResponseSchema,
  RenewSessionResponseSchema,
  ReorderTicketFormsRequestSchema,
  RequestCreateRequestSchema,
  RequestResponseSchema,
  RequestUpdateInputSchema,
  RequestsResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCollectionsResponseSchema,
  ReverseLookupResponseSchema,
  SLAPoliciesReorderRequestSchema,
  SLAPoliciesResponseSchema,
  SLAPolicyFilterDefinitionResponseSchema,
  SLAPolicyRequestSchema,
  SLAPolicyResponseSchema,
  SLAPolicyUpdateInputSchema,
  SatisfactionRatingInputSchema,
  SatisfactionRatingResponseSchema,
  SatisfactionRatingsCountResponseSchema,
  SatisfactionRatingsResponseSchema,
  SatisfactionReasonResponseSchema,
  SatisfactionReasonsResponseSchema,
  SavedSearchInputSchema,
  SavedSearchResponseSchema,
  SavedSearchesResponseSchema,
  SearchCountResponseSchema,
  SearchExportResponseSchema,
  SearchResponseSchema,
  SecuritySettingsResponseSchema,
  SessionResponseSchema,
  SessionsResponseSchema,
  SharingAgreementCreateRequestSchema,
  SharingAgreementResponseSchema,
  SharingAgreementUpdateInputSchema,
  SharingAgreementsResponseSchema,
  SkillBasedRoutingAttributeDefinitionsSchema,
  SkillBasedRoutingAttributeResponseSchema,
  SkillBasedRoutingAttributeValueResponseSchema,
  SkillBasedRoutingAttributeValuesResponseSchema,
  SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema,
  SkillBasedRoutingAttributesResponseSchema,
  SkillBasedRoutingTicketFulfilledResponseSchema,
  SubticketCreateResponseSchema,
  SupportAddressResponseSchema,
  SupportAddressesResponseSchema,
  SuspendedTicketResponseSchema,
  SuspendedTicketsAttachmentsResponseSchema,
  SuspendedTicketsExportResponseSchema,
  SuspendedTicketsResponseSchema,
  SuspensionResponseSchema,
  TagCountResponseSchema,
  TagsByObjectIdResponseSchema,
  TagsResponseSchema,
  TargetFailureResponseSchema,
  TargetFailuresResponseSchema,
  TargetResponseSchema,
  TargetsResponseSchema,
  TaskItemInstanceResponseSchema,
  TaskItemInstancesResponseSchema,
  TaskListByTicketIdResponseSchema,
  TaskListCreateResponseSchema,
  TaskListInstanceResponseSchema,
  TaskListTemplateCreateRequestSchema,
  TaskListTemplateResponseSchema,
  TaskListTemplatesResponseSchema,
  TaskObjectLinkResponseSchema,
  TaskObjectLinksResponseSchema,
  TasksByTaskListTemplateIdResponseSchema,
  TicketAuditResponseSchema,
  TicketAuditsCountResponseSchema,
  TicketAuditsResponseNoneCursorSchema,
  TicketAuditsResponseSchema,
  TicketChatCommentRedactionResponseSchema,
  TicketCommentResponseSchema,
  TicketCommentsCountResponseSchema,
  TicketCommentsResponseSchema,
  TicketContentPinSchema,
  TicketCreateVoicemailTicketRequestSchema,
  TicketFieldCountResponseSchema,
  TicketFieldRequestSchema,
  TicketFieldResponseSchema,
  TicketFieldUpdateInputSchema,
  TicketFieldsResponseSchema,
  TicketFieldsShowManyResponseSchema,
  TicketFormRequestSchema,
  TicketFormResponseSchema,
  TicketFormStatusesCreateParamsSchema,
  TicketFormStatusesResponseSchema,
  TicketFormStatusesUpdateParamsSchema,
  TicketFormUpdateInputSchema,
  TicketFormsResponseSchema,
  TicketImportInputSchema,
  TicketMetricEventsResponseSchema,
  TicketMetricsByTicketMetricIdResponseSchema,
  TicketMetricsResponseSchema,
  TicketObjectSchema,
  TicketRelatedInformationSchema,
  TicketResponseSchema,
  TicketSkipCreationSchema,
  TicketSkipsResponseSchema,
  TicketUpdateResponseSchema,
  TicketsCreateRequestSchema,
  TicketsResponseSchema,
  TicketsUpdateRequestSchema,
  TimeBasedExportIncrementalTicketsResponseSchema,
  TimeBasedExportIncrementalUsersResponseSchema,
  TrialAccountRequestSchema,
  TrialAccountResponseSchema,
  TriggerBulkUpdateRequestSchema,
  TriggerCategoriesResponseSchema,
  TriggerCategoryRequestSchema,
  TriggerCategoryResponseSchema,
  TriggerDefinitionResponseSchema,
  TriggerLimitsResponseSchema,
  TriggerObjectSchema,
  TriggerReorderRequestSchema,
  TriggerResponseSchema,
  TriggerRevisionResponseSchema,
  TriggerRevisionsResponseSchema,
  TriggerUpdateObjectSchema,
  TriggerValidationResponseSchema,
  TriggerWithCategoryRequestSchema,
  TriggersResponseSchema,
  TwitterChannelResponseSchema,
  TwitterChannelTwicketStatusResponseSchema,
  TwitterChannelsResponseSchema,
  UpdateEmailSettingsRequestSchema,
  UserBrandSeparationInputSchema,
  UserEntitlementsFullResponseSchema,
  UserFieldOptionCreateOrUpdateInputSchema,
  UserFieldRequestSchema,
  UserFieldResponseSchema,
  UserFieldUpdateInputSchema,
  UserFieldsReorderRequestSchema,
  UserFieldsResponseSchema,
  UserIdentitiesResponseSchema,
  UserIdentityCreateInputSchema,
  UserIdentityResponseSchema,
  UserIdentityUpdateInputSchema,
  UserMigrationJobStatusResponseSchema,
  UserMoveReferencesResponseSchema,
  UserOrganizationMembershipInputSchema,
  UserPasswordRequirementsResponseSchema,
  UserRelatedResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
  UserSettingsResponseSchema,
  UserSettingsUpdateRequestSchema,
  UserUpdateInputSchema,
  UserUpdateRequestSchema,
  UsersRequestSchema,
  UsersResponseSchema,
  ViewCountResponseSchema,
  ViewCountsResponseSchema,
  ViewExportResponseSchema,
  ViewPreviewCountRequestSchema,
  ViewPreviewInputSchema,
  ViewRequestSchema,
  ViewResponseSchema,
  ViewUpdateInputSchema,
  ViewsCountResponseSchema,
  ViewsResponseSchema,
  WhatsappTemplateLanguagesResponseSchema,
  WhatsappTemplateObjectSchema,
  WhatsappTemplatesResponseSchema,
  WorkspaceInputSchema,
  WorkspaceObjectSchema,
  WorkspaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2TargetTypeTargetIdRelationshipFieldsFieldIdSourceType: t.procedure
    .input(
      type({
        target_type: 'string',
        target_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        source_type: 'string',
      }),
    )
    .output(ReverseLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountEmailSettings: t.procedure.output(EmailSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2AccountEmailSettings: t.procedure
    .input(UpdateEmailSettingsRequestSchema)
    .output(EmailSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountSettings: t.procedure
    .input(type({ 'authenticity_token?': 'string' }))
    .output(AccountSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AccountSettings: t.procedure
    .input(AccountSettingsUpdateRequestSchema)
    .output(AccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Accounts: t.procedure
    .input(TrialAccountRequestSchema)
    .output(TrialAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAvailable: t.procedure
    .input(type({ subdomain: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      type({
        'since?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'sort?': 'string',
        'per_page?': 'number.integer >= 1',
        'include?': 'string',
      }),
    )
    .output(ActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityId: t.procedure
    .input(
      type({
        activity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesCount: t.procedure.output(ActivitiesCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2AnyChannelChannelbackReportError: t.procedure
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelPush: t.procedure
    .output(ChannelFrameworkPushResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelValidateToken: t.procedure
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApiTokens: t.procedure
    .input(type({ 'include_users?': 'boolean' }))
    .output(ApiTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApiTokens: t.procedure
    .input(CreateApiTokenRequestSchema)
    .output(ApiTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ApiTokensId: t.procedure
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
        api_token: type({
          'active?': type('boolean').describe(
            'If set to false, deactivates the token so it can no longer authenticate API requests',
          ),
          'description?': type('string').describe(
            'The description of the token that displays in the Admin Center',
          ),
        }),
      }),
    )
    .output(ApiTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApiTokensId: t.procedure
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
  postApiV2ApprovalClarificationFlowMessages: t.procedure
    .input(
      type({
        approval_request_id: type('string').describe(
          'The id of the approval request to add the message to',
        ),
        message: type('string').describe('The content of the message'),
        'raw?': type('unknown | null').describe(
          'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
        ),
        'via?': type("'SUPPORT' | 'SLACK' | '' | null").describe(
          'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
        ),
      }),
    )
    .output(ApprovalClarificationFlowMessagesShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalClarificationFlowMessagesApprovalRequestId: t.procedure
    .input(type({ approval_request_id: 'string' }))
    .output(ApprovalClarificationFlowMessagesShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      type({
        'filter[status]?': 'string',
        'filter[assignee_user_id]?': 'string',
        'filter[assignee_group_id]?': 'string',
        'before_cursor?': 'string',
        'after_cursor?': 'string',
        'include?': 'string',
      }),
    )
    .output(ApprovalRequestsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequests: t.procedure
    .input(ApprovalRequestCreateRequestSchema)
    .output(ApprovalRequestCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsId: t.procedure
    .input(type({ workflow_instance_id: 'string', id: 'string' }))
    .output(ApprovalRequestShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecision: t.procedure
    .input(
      type({
        workflow_instance_id: 'string',
        id: 'string',
        'notes?': type('string').describe('Optional notes to record with the decision'),
        status: type('string').describe(
          'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
        ),
      }),
    )
    .output(ApprovalRequestShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdraw: t.procedure
    .input(
      type({
        workflow_instance_id: 'string',
        withdrawn_reason: type('string').describe(
          'Reason provided for withdrawing the approval request(s)',
        ),
      }),
    )
    .output(ApprovalWorkflowInstanceWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'attachment?': AttachmentUpdateInputSchema,
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachment_id: type('bigint | number.integer')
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
  getApiV2AuditLogs: t.procedure
    .input(
      type({
        'ids[]?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'filter[source_type]?': 'string',
        'filter[source_id]?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[actor_id]?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[ip_address]?': 'string',
        'filter[created_at]?': 'string',
        'filter[action]?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'sort?': 'string',
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(AuditLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditLogsAuditLogId: t.procedure
    .input(
      type({
        audit_log_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AuditLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditLogsExport: t.procedure
    .input(
      type({
        'filter[source_type]?': 'string',
        'filter[source_id]?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[actor_id]?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'filter[ip_address]?': 'string',
        'filter[created_at]?': 'string',
        'filter[action]?': 'string',
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutocompleteTags: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AutocompleteTags: t.procedure
    .input(type({ 'name?': 'string', 'per_page?': 'number.integer >= 1' }))
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Automations: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'active?': 'boolean',
        'include?': 'string',
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Automations: t.procedure
    .input(AutomationRequestSchema)
    .output(AutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutomationsAutomationId: t.procedure
    .input(
      type({
        automation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AutomationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsAutomationId: t.procedure
    .input(
      type({
        automation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        automation: AutomationUpdateInputSchema,
      }),
    )
    .output(AutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AutomationsAutomationId: t.procedure
    .input(
      type({
        automation_id: type('bigint | number.integer')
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
  getApiV2AutomationsActive: t.procedure.output(AutomationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2AutomationsDestroyMany: t.procedure
    .input(
      type({
        'ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutomationsSearch: t.procedure
    .input(
      type({
        query: 'string',
        'active?': 'boolean',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsUpdateMany: t.procedure
    .input(AutomationsUpdateManyRequestSchema)
    .output(AutomationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Bookmarks: t.procedure.output(BookmarksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Bookmarks: t.procedure
    .input(BookmarkCreateRequestSchema)
    .output(BookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BookmarksBookmarkId: t.procedure
    .input(
      type({
        bookmark_id: type('bigint | number.integer')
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
  getApiV2BrandAgents: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
      }),
    )
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandAgents: t.procedure
    .input(BrandAgentCreateRequestSchema)
    .output(BrandAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandAgentsBrandAgentId: t.procedure
    .input(type({ brand_agent_id: 'string' }))
    .output(BrandAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandAgentsBrandAgentId: t.procedure
    .input(type({ brand_agent_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'assignable_from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_deleted?': 'boolean',
        'include?': "'permissions'",
      }),
    )
    .output(BrandsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Brands: t.procedure
    .input(BrandCreateRequestSchema)
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandId: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
      }),
    )
    .output(BrandResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandId: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'brand?': BrandObjectSchema,
      }),
    )
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandId: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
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
  getApiV2BrandsBrandIdAgents: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdCheckHostMapping: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(HostMappingObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandIdLogo: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandIdLogo: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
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
  getApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BrandUserMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_migration: type({
          direction: BrandUserMigrationDirectionSchema,
          mode: "'manual' | 'auto'",
        }),
      }),
    )
    .output(BrandUserMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationId: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    )
    .output(BrandUserMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsers: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'status?': "'not_started' | 'in_progress' | 'failed' | 'conflicted' | 'completed' | 'all'",
      }),
    )
    .output(BrandUserMigrationUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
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
    .output(BrandUserMigrationPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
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
    .output(BrandUserMigrationResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistent: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
      }),
    )
    .output(BrandUserMigrationInconsistenciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateMany: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
        user_ids: type(
          type(
            type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            ).or(
              type('string')
                .and(/^\s*(?:[0-9]+|-0+)\s*$/)
                .describe('Numeric string; the same integer bounds are enforced after coercion'),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
          ),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewMany: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
        user_ids: type(
          type(
            type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow(
                  (data, ctx) =>
                    data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                ),
            ).or(
              type('string')
                .and(/^\s*(?:[0-9]+|-0+)\s*$/)
                .describe('Numeric string; the same integer bounds are enforced after coercion'),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
          ),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdValidations: t.procedure
    .input(
      type({
        brand_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        migration_id: 'string',
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsCheckHostMapping: t.procedure
    .input(type({ host_mapping: 'string', subdomain: 'string' }))
    .output(HostMappingObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterMonitoredTwitterHandles: t.procedure
    .output(TwitterChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterMonitoredTwitterHandlesMonitoredTwitterHandleId: t.procedure
    .input(
      type({
        monitored_twitter_handle_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TwitterChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsTwitterTickets: t.procedure
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterTicketsCommentIdStatuses: t.procedure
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
        'ids?': 'string',
      }),
    )
    .output(TwitterChannelTwicketStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplay: t.procedure
    .input(
      type({
        agent_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('empty'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplay: t.procedure
    .input(
      type({
        agent_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    .output(type('string').describe('empty'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceTickets: t.procedure
    .input(TicketCreateVoicemailTicketRequestSchema)
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplates: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'integration_id?': 'string',
        'is_active?': 'boolean',
        'category?': 'string',
        'language?': 'string',
        'name?': 'string',
      }),
    )
    .output(WhatsappTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesTemplateIdToggle: t.procedure
    .input(
      type({
        template_id: 'string',
        is_active: type('boolean').describe(
          'Whether the template should be enabled for the account',
        ),
      }),
    )
    .output(type({ 'whatsapp_template?': WhatsappTemplateObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplatesLanguages: t.procedure
    .input(type({ 'integration_id?': 'string' }))
    .output(WhatsappTemplateLanguagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesToggleMany: t.procedure
    .input(
      type({
        is_active: type('boolean').describe(
          'Whether the templates should be enabled for the account',
        ),
        template_ids: type('string[]').describe(
          'The WABA (WhatsApp) identifiers of the templates to update',
        ),
      }),
    )
    .output(WhatsappTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatFileRedactionsTicketId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        chat_id: type('string').describe(
          'The `chat_id` in the `ChatStartedEvent` event in the ticket audit.',
        ),
        'chat_indexes?': type('number.integer[]').describe(
          'The array of `chat_index` in the `ChatFileAttachment` event in the ticket audit. Mandatory if `message_ids` is not used.',
        ),
        'message_ids?': type('string[]').describe(
          'The array of `message_id` in the `ChatFileAttachment` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatFileAttachment that is part of a conversation history. Mandatory if `chat_indexes` is not used.',
        ),
      }),
    )
    .output(TicketChatCommentRedactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatRedactionsTicketId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        chat_id: type('string').describe(
          'The `chat_id` in the `ChatStartedEvent` event in the ticket audit.',
        ),
        'chat_index?': type('number.integer').describe(
          'The `chat_index` in the `ChatMessage` event in the ticket audit. Mandatory if `message_id` is not used.',
        ),
        'message_id?': type('string').describe(
          'The `message_id` of the `ChatMessage` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatMessage that is part of a conversation history. Mandatory if `chat_index` is not used.',
        ),
        text: type('string').describe(
          'The `message` in the `ChatMessage` event in the ticket audit. Wrap `message` with `<redact>` tags.',
        ),
      }),
    )
    .output(TicketChatCommentRedactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CommentRedactionsTicketCommentId: t.procedure
    .input(
      type({
        ticket_comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_attachment_urls?': type('string[]').describe(
          'Array of attachment URLs belonging to the comment to be redacted.',
        ),
        'html_body?': type('string').describe(
          'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
        ),
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the ticket.'),
      }),
    )
    .output(TicketCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesJson: t.procedure
    .output(type({ 'countries?': type(CountryObjectSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesIdJson: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'country?': CountryObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjects: t.procedure
    .input(type({ 'include_ui_path?': 'boolean' }))
    .output(CustomObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjects: t.procedure
    .input(CustomObjectsCreateRequestSchema)
    .output(CustomObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'include_permissions_metadata?': 'boolean',
        'include_ui_path?': 'boolean',
      }),
    )
    .output(CustomObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(type({ custom_object_key: 'string', 'custom_object?': CustomObjectUpdateInputSchema }))
    .output(CustomObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .output(AccessRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'access_rule?': type({
          'conditions?': type({
            'all?': type(AccessRuleConditionSchema)
              .array()
              .describe('All conditions must be true (AND logic)'),
            'any?': type(AccessRuleConditionSchema)
              .array()
              .describe('Any condition can be true (OR logic)'),
          }).describe('The conditions that define when this rule applies'),
          'description?': type('string').describe('A description of what this access rule does'),
          'title?': type('string').describe('The title of the access rule'),
        }),
      }),
    )
    .output(AccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(type({ custom_object_key: 'string', id: 'string' }))
    .output(AccessRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(type({ custom_object_key: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        id: 'string',
        'access_rule?': type({
          'conditions?': type({
            'all?': type(AccessRuleConditionSchema)
              .array()
              .describe('All conditions must be true (AND logic)'),
            'any?': type(AccessRuleConditionSchema)
              .array()
              .describe('Any condition can be true (OR logic)'),
          }).describe('The conditions that define when this rule applies'),
          'description?': type('string').describe('A description of what this access rule does'),
          'title?': type('string').describe('The title of the access rule'),
        }),
      }),
    )
    .output(AccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitions: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .output(AccessRuleDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(type({ custom_object_key: 'string', 'include_standard_fields?': 'boolean' }))
    .output(CustomObjectFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(type({ custom_object_key: 'string', 'custom_object_field?': CustomObjectFieldSchema }))
    .output(CustomObjectFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        custom_object_field_key_or_id: 'string',
        'include_standard_fields?': 'boolean',
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(type({ custom_object_key: 'string', custom_object_field_key_or_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        custom_object_field_key_or_id: 'string',
        'custom_object_field?': CustomObjectFieldUpdateInputSchema,
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyFieldsReorder: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        custom_object_field_ids: type('string[]').describe(
          "The ids of the object's custom fields, in the desired order. Required",
        ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyJobs: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'job?': type({
          'action?': 'string',
          'items?': type(type(CustomObjectRecordSchema).or('string'))
            .array()
            .describe(
              'An array of record objects for job actions that create, update, or set. An array of strings for job actions that delete.',
            ),
          'unique_field_key?': type('string').describe(
            'The key of the unique field that identifies the records. Required for the `create_or_update_by_unique_field` and `delete_by_unique_field` actions.',
          ),
        }),
      }),
    )
    .output(CustomObjectRecordsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimit: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPolicies: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .output(PermissionPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(type({ custom_object_key: 'string', id: 'string' }))
    .output(PermissionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        id: 'string',
        'policy?': type({
          'records?': type({
            'create?': PermissionActionSchema,
            'delete?': PermissionActionSchema,
            'read?': PermissionActionSchema,
            'update?': PermissionActionSchema,
          }).describe('Permission settings for different record operations'),
        }),
      }),
    )
    .output(PermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'filter[ids]?': 'string',
        'filter[external_ids]?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(type({ custom_object_key: 'string', 'custom_object_record?': CustomObjectRecordSchema }))
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
        'custom_object_record?': CustomObjectRecordSchema,
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(type({ custom_object_key: 'string', custom_object_record_id: 'string' }))
    .output(CustomObjectRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(type({ custom_object_key: 'string', custom_object_record_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        custom_object_record_id: 'string',
        'custom_object_record?': type(CustomObjectRecordUpdateInputSchema)
          .or('unknown | null')
          .describe(
            'The record attributes to update. `null` is accepted and is a no-op — the record is returned unchanged with a 200',
          ),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(type({ custom_object_key: 'string', record_id: 'string' }))
    .output(CustomObjectRecordAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(type({ custom_object_key: 'string', record_id: 'string' }))
    .output(CustomObjectRecordAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        record_id: 'string',
        id: 'string',
        custom_object_record_attachment: type({
          malware_access_override: type('boolean').describe(
            'If true, allows access to an attachment flagged as malware. If false, blocks access to such an attachment.',
          ),
        }),
      }),
    )
    .output(CustomObjectRecordAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(type({ custom_object_key: 'string', record_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownload: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        record_id: 'string',
        id: 'string',
        'inline?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsAutocomplete: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'name?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
        'field_id?': 'string',
        'source?': 'string',
        'filter[dynamic_values]?': type({ '[string]': 'number.integer' }),
        'requester_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignee_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'organization_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCount: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .output(
      type({
        'count?': type({
          '[string]': type({
            'refreshed_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the last count was performed'),
            'value?': type('number.integer').describe(
              'Number of records at the time of the latest count operation',
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'query?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'query?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
        body: type(CustomObjectRecordsFilteredSearchRequestBasicSchema).or(
          CustomObjectRecordsFilteredSearchRequestComplexSchema,
        ),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsShowByUniqueIdentifier: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
        'custom_object_record?': CustomObjectRecordSchema,
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'external_id?': 'string',
        'name?': 'string',
        'unique_field_value?': type({ '[string]': 'string' }),
        'custom_object_record?': CustomObjectRecordSchema,
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'active?': 'boolean',
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(type({ custom_object_key: 'string', 'trigger?': ObjectTriggerObjectSchema }))
    .output(ObjectTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        trigger_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ObjectTriggerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        trigger_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'trigger?': ObjectTriggerUpdateObjectSchema,
      }),
    )
    .output(ObjectTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        trigger_id: type('bigint | number.integer')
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
  getApiV2CustomObjectsCustomObjectKeyTriggersActive: t.procedure
    .input(type({ custom_object_key: 'string', 'sort_by?': 'string', 'sort_order?': 'string' }))
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersDefinitions: t.procedure
    .input(type({ custom_object_key: 'string' }))
    .output(ObjectTriggerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyMany: t.procedure
    .input(type({ custom_object_key: 'string', ids: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersSearch: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'query?': 'string',
        'filter?': 'string',
        'active?': 'boolean',
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersUpdateMany: t.procedure
    .input(
      type({
        custom_object_key: 'string',
        'triggers?': type(ObjectTriggerBulkUpdateItemSchema).array(),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsLimitsObjectLimit: t.procedure
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsLimitsRecordLimit: t.procedure
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomRoles: t.procedure.output(CustomRolesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2CustomRoles: t.procedure.output(CustomRoleResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      type({
        custom_role_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      type({
        custom_role_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      type({
        custom_role_id: type('bigint | number.integer')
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
  putApiV2CustomStatusDefault: t.procedure
    .input(BulkUpdateDefaultCustomStatusRequestSchema)
    .output(BulkUpdateDefaultCustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatuses: t.procedure
    .input(type({ 'status_categories?': 'string', 'active?': 'boolean', 'default?': 'boolean' }))
    .output(CustomStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomStatuses: t.procedure
    .input(CustomStatusCreateRequestSchema)
    .output(CustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      type({
        custom_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      type({
        custom_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'custom_status?': CustomStatusUpdateInputSchema,
      }),
    )
    .output(CustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      type({
        custom_status_id: type('bigint | number.integer')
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
  postApiV2CustomStatusesCustomStatusIdTicketFormStatuses: t.procedure
    .input(
      type({
        custom_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ticket_form_status?': type(
          type({
            'ticket_form_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The id of the ticket form'),
          }),
        ).array(),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesShowMany: t.procedure
    .input(type({ 'ids?': 'string' }))
    .output(CustomStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedTickets: t.procedure
    .input(
      type({
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'support_type_scope?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(ListDeletedTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsTicketIdRestore: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsDestroyMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsRestoreMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsers: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'limit?': 'number.integer >= 1',
        'order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    )
    .output(DeletedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      type({
        deleted_user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DeletedUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      type({
        deleted_user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DeletedUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersCount: t.procedure.output(CountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2DeletionSchedules: t.procedure
    .output(type({ 'deletion_schedules?': type(DeletionScheduleSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DeletionSchedules: t.procedure
    .input(type({ 'deletion_schedule?': DeletionScheduleSchema }))
    .output(type({ 'deletion_schedule?': DeletionScheduleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      type({
        deletion_schedule_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'deletion_schedule?': DeletionScheduleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      type({
        deletion_schedule_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'deletion_schedule?': DeletionScheduleSchema,
      }),
    )
    .output(type({ 'deletion_schedule?': DeletionScheduleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      type({
        deletion_schedule_id: type('bigint | number.integer')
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
  getApiV2DynamicContentItems: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
      }),
    )
    .output(DynamicContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItems: t.procedure
    .input(DynamicContentRequestSchema)
    .output(DynamicContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DynamicContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        item: DynamicContentUpdateInputSchema,
      }),
    )
    .output(DynamicContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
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
  getApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
      }),
    )
    .output(DynamicContentVariantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        variant: DynamicContentVariantInputSchema,
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dynamic_content_variant_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dynamic_content_variant_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        variant: type(DynamicContentVariantUpdateInputSchema)
          .or(type(type({})).or('null'))
          .describe(
            'The attributes to update. `null` is accepted and is a no-op — the variant is returned unchanged with a 200',
          ),
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dynamic_content_variant_id: type('bigint | number.integer')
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
  postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateMany: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        variants: type(type(DynamicContentVariantInputSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'The variants to create. The request is rejected with a 400 if the array is missing or empty, or if it holds more than 100 variants —\nthe shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are created by a background job, so each one succeeds or fails\nindependently: a variant with a missing or invalid attribute fails on its own rather than failing the request. Check the returned job\nstatus for the per-variant result\n',
          ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateMany: t.procedure
    .input(
      type({
        dynamic_content_item_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        variants: type(type(DynamicContentVariantBulkUpdateItemSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'The variants to update, each identified by its id. The request is rejected with a 400 if the array is missing or empty, or if it holds\nmore than 100 variants — the shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are updated by a background job, so each one\nsucceeds or fails independently — check the returned job status for the per-variant result\n',
          ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsShowMany: t.procedure
    .input(type({ 'identifiers?': 'string' }))
    .output(DynamicContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotifications: t.procedure
    .input(
      type({
        filter: type({
          'comment_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'notification_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'ticket_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
        'per_page?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(EmailNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsNotificationId: t.procedure
    .input(
      type({
        notification_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EmailNotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsShowMany: t.procedure
    .input(type({ 'ids?': 'string', 'comment_ids?': 'string', 'ticket_ids?': 'string' }))
    .output(EmailNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentities: t.procedure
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
        'type[]?': type("'email' | 'phone_number'").array(),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EndUsersUserIdIdentities: t.procedure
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
        'type[]?': type("'email' | 'phone_number'").array(),
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        identity: EndUserIdentityCreateInputSchema,
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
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
        user_identity_id: type('bigint | number.integer')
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
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMemberships: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include?': 'string',
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupMemberships: t.procedure
    .input(CreateGroupMembershipRequestSchema)
    .output(GroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      type({
        group_membership_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      type({
        group_membership_id: type('bigint | number.integer')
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
  getApiV2GroupMembershipsAssignable: t.procedure
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupMembershipsCreateMany: t.procedure
    .input(BulkCreateGroupMembershipsRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsDestroyMany: t.procedure
    .input(type({ 'ids?': 'string' }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPolicies: t.procedure.output(GroupSLAPoliciesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2GroupSlasPolicies: t.procedure
    .input(GroupSLAPolicyRequestSchema)
    .output(GroupSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(type({ group_sla_policy_id: 'string' }))
    .output(GroupSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(
      type({ group_sla_policy_id: 'string', group_sla_policy: GroupSLAPolicyUpdateInputSchema }),
    )
    .output(GroupSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(type({ group_sla_policy_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPoliciesDefinitions: t.procedure
    .output(GroupSLAPolicyFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesReorder: t.procedure
    .input(GroupSLAPolicyReorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Groups: t.procedure
    .input(
      type({
        'exclude_deleted?': 'boolean',
        'include?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Groups: t.procedure
    .input(CreateGroupRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupId: t.procedure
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
        'include?': 'string',
      }),
    )
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupsGroupId: t.procedure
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
        group: type({
          'description?': type('string').describe('The description of the group'),
          'is_public?': type('boolean').describe(
            "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
          ),
          'name?': type('string').describe('The name of the group'),
        }),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupsGroupId: t.procedure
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
  getApiV2GroupsGroupIdMemberships: t.procedure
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
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdMembershipsAssignable: t.procedure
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
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsers: t.procedure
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
        'role?': 'string',
        'role[]?': 'string[]',
        'permission_set?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_id?': 'string',
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsersCount: t.procedure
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
        'role?': 'string',
        'role[]?': 'string[]',
        'permission_set?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAssignable: t.procedure.output(GroupsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GroupsAutocomplete: t.procedure
    .input(type({ name: 'string' }))
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAvailableAgents: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(AvailableAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsCount: t.procedure.output(GroupsCountObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GroupsDefault: t.procedure.output(GroupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2ImportsTickets: t.procedure
    .input(type({ 'archive_immediately?': 'boolean', 'ticket?': TicketImportInputSchema }))
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ImportsTicketsCreateMany: t.procedure
    .input(
      type({
        'archive_immediately?': 'boolean',
        'tickets?': type(TicketImportInputSchema).array(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalIncrementalResourceSample: t.procedure
    .input(type({ start_time: 'number.integer', incremental_resource: 'string' }))
    .output(TimeBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalCustomObjectsCustomObjectKeyCursor: t.procedure
    .input(
      type({
        'start_time?': 'number.integer',
        'cursor?': 'string',
        custom_object_key: 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 1000',
        'filter[exclude_deleted]?': 'boolean',
      }),
    )
    .output(IncrementalCustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalOrganizations: t.procedure
    .input(type({ start_time: 'number.integer', 'per_page?': 'number.integer' }))
    .output(ExportIncrementalOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingAttributeValues: t.procedure
    .output(IncrementalSkillBasedRoutingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingAttributes: t.procedure
    .output(IncrementalSkillBasedRoutingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingInstanceValues: t.procedure
    .output(IncrementalSkillBasedRoutingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketEvents: t.procedure
    .input(
      type({ start_time: 'number.integer', 'support_type_scope?': 'string', 'include?': 'string' }),
    )
    .output(ExportIncrementalTicketEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketMetricEvents: t.procedure
    .input(
      type({
        start_time: 'number.integer',
        'include_changes?': 'boolean',
        'exclude_deleted?': 'boolean',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
      }),
    )
    .output(TicketMetricEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTickets: t.procedure
    .input(type({ start_time: 'number.integer', 'support_type_scope?': 'string' }))
    .output(TimeBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketsCursor: t.procedure
    .input(
      type({
        'start_time?': 'number.integer',
        'cursor?': 'string',
        'support_type_scope?': 'string',
      }),
    )
    .output(CursorBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsers: t.procedure
    .input(type({ start_time: 'number.integer', 'per_page?': 'number.integer' }))
    .output(TimeBasedExportIncrementalUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsersCursor: t.procedure
    .input(
      type({ 'start_time?': 'number.integer', 'cursor?': 'string', 'per_page?': 'number.integer' }),
    )
    .output(CursorBasedExportIncrementalUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypes: t.procedure
    .output(ItamAssetTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetTypes: t.procedure
    .input(ItamAssetTypeCreateRequestSchema)
    .output(ItamAssetTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(type({ asset_type_id: 'string' }))
    .output(ItamAssetTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(type({ asset_type_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(
      type({
        asset_type_id: 'string',
        'asset_type?': type({
          'description?': type('string | null').describe('A description of the asset type'),
          'external_id?': type('string | null').describe(
            'An id you can use to link asset types to external data',
          ),
          'name?': type('string').describe('A unique display name for the asset type'),
          'photo?': type('unknown | null').describe(
            'Sets or removes the asset type\'s icon. Setting an icon requires a `multipart/form-data` request with a file field named `asset_type[photo][uploaded_data]` — see the "Adding a photo" code sample. Pass `null` to remove the existing icon via a normal JSON request.',
          ),
        }),
      }),
    )
    .output(ItamAssetTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFields: t.procedure
    .input(type({ asset_type_id: 'string' }))
    .output(ItamAssetTypeFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldId: t.procedure
    .input(
      type({
        asset_type_id: 'string',
        asset_type_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ItamAssetFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssets: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'filter[ids]?': 'string',
        'filter[external_ids]?': 'string',
      }),
    )
    .output(ItamAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssets: t.procedure
    .input(ItamAssetCreateRequestSchema)
    .output(ItamAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(type({ asset_id: 'string' }))
    .output(ItamAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(type({ asset_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(
      type({
        asset_id: 'string',
        asset: type({
          'asset_tag?': type('string | null').describe('The tag for the asset'),
          'asset_type_id?': type('string').describe('Id of the asset type'),
          'custom_field_values?': type('unknown | null').describe(
            "Custom asset field keys and values. Only the supplied keys are updated. The keys must be custom fields applicable to the asset's asset type. A `null` for the object itself is accepted and leaves every custom field value untouched, as is `{}`. A `null` against an individual key is the opposite - it clears that field's value, unless the field is required, in which case the update is rejected",
          ),
          'external_id?': type('string | null').describe(
            'An id you can use to link an asset to external data',
          ),
          'location_id?': type('string | null').describe('Id of the asset location'),
          'manufacturer?': type('string | null').describe("The asset's manufacturer name"),
          'model?': type('string | null').describe("The asset's model name"),
          'name?': type('string').describe(
            'Display name for the asset. Cannot be set to an empty value',
          ),
          'notes?': type('string | null').describe("The asset's notes"),
          'organization_id?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Id of the organization the asset is associated with'),
          'purchase_cost?': type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          )
            .or('null')
            .describe("The asset's purchase cost"),
          'purchase_date?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          )
            .or('null')
            .describe("The asset's purchase date"),
          'serial_number?': type('string | null').describe("The asset's serial number"),
          'status_id?': type('string').describe('Id of current status of the asset'),
          'user_id?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Id of the user the asset is assigned to'),
          'vendor?': type('string | null').describe("The asset's vendor name"),
          'warranty_expiration?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          )
            .or('null')
            .describe("The asset's warranty expiration date"),
        }).describe(
          'Only the supplied properties are updated. Properties omitted from the request keep their current values',
        ),
      }),
    )
    .output(ItamAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsJobs: t.procedure
    .input(ItamAssetBulkJobRequestSchema)
    .output(ItamAssetBulkJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      type({
        query: 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
      }),
    )
    .output(ItamAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
        body: type(ItamAssetFilteredSearchRequestBasicSchema).or(
          ItamAssetFilteredSearchRequestComplexSchema,
        ),
      }),
    )
    .output(ItamAssetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementFields: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
      }),
    )
    .output(ItamAssetFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementFields: t.procedure
    .input(ItamAssetFieldGlobalCreateRequestSchema)
    .output(ItamAssetFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementFieldsId: t.procedure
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
    .output(ItamAssetFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementFieldsId: t.procedure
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
  patchApiV2ItAssetManagementFieldsId: t.procedure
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
        'asset_type_ids?': type("string[] | 'all' | 'none'").describe(
          'Array of asset type ids, "all", or "none". If "none", the field isn\'t attached to any asset type.',
        ),
        'field?': ItamAssetFieldSchema,
      }),
    )
    .output(ItamAssetFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocations: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
      }),
    )
    .output(ItamAssetLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementLocations: t.procedure
    .input(ItamAssetLocationCreateRequestSchema)
    .output(ItamAssetLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(type({ location_id: 'string' }))
    .output(ItamAssetLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(type({ location_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(
      type({
        location_id: 'string',
        'location?': type({
          'external_id?': type('string | null').describe(
            'An id you can use to connect a location to external data',
          ),
          'name?': type('string').describe('Display name for the location'),
        }),
      }),
    )
    .output(ItamAssetLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementStatuses: t.procedure
    .output(ItamAssetStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementStatuses: t.procedure
    .input(ItamAssetStatusCreateRequestSchema)
    .output(ItamAssetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(type({ status_id: 'string' }))
    .output(ItamAssetStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(type({ status_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(
      type({
        status_id: 'string',
        'status?': type({
          'description?': type('string | null').describe('Description of the status'),
          'external_id?': type('string | null').describe(
            'An id you can use to connect a status to external data',
          ),
          'name?': type('string').describe('Display name for the status'),
        }),
      }),
    )
    .output(ItamAssetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatuses: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
      }),
    )
    .output(JobStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesJobStatusId: t.procedure
    .input(type({ job_status_id: 'string' }))
    .output(type(JobStatusResponseSchema).or(UserMigrationJobStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesShowMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(JobStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Locales: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesLocaleId: t.procedure
    .input(type({ locale_id: 'string' }))
    .output(LocaleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesAgent: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesCurrent: t.procedure.output(LocaleResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesDetectBestLocale: t.procedure.output(LocaleResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesPublic: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Macros: t.procedure
    .input(
      type({
        'include?': 'string',
        'access?': 'string',
        'active?': 'boolean',
        'category?': 'number.integer',
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only_viewable?': 'boolean',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'sort?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Macros: t.procedure
    .input(type({ 'macro?': MacroInputSchema }))
    .output(type({ 'macro?': MacroObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroId: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MacroResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosMacroId: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'macro?': MacroInputSchema,
      }),
    )
    .output(type({ 'macro?': MacroObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosMacroId: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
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
  getApiV2MacrosMacroIdApply: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'normalize_comment?': 'boolean',
      }),
    )
    .output(MacroApplyTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MacroAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MacroAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActions: t.procedure.output(type({ 'actions?': 'unknown[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosActive: t.procedure
    .input(
      type({
        'include?': 'string',
        'access?': 'string',
        'category?': 'number.integer',
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
      }),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosAttachments: t.procedure.output(MacroAttachmentResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosAttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MacroAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosAttachmentsAttachmentIdContent: t.procedure
    .input(
      type({
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosCategories: t.procedure.output(MacroCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosDefinitions: t.procedure
    .output(type({ 'definitions?': type({ 'actions?': 'unknown[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosDestroyMany: t.procedure
    .input(
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosGroups: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMostUsed: t.procedure.output(MostUsedMacrosResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosNew: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MacroResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosSearch: t.procedure
    .input(
      type({
        'include?': 'string',
        'access?': 'string',
        'active?': 'boolean',
        'category?': 'number.integer',
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only_viewable?': 'boolean',
        'sort_by?': 'string',
        'sort_order?': 'string',
        query: 'string',
      }),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosUpdateMany: t.procedure
    .input(MacroUpdateManyInputSchema)
    .output(MacrosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClients: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    )
    .output(OAuthClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OauthClients: t.procedure.output(OauthClientResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2OauthClientsOauthClientId: t.procedure
    .input(
      type({
        oauth_client_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OauthClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OauthClientsOauthClientId: t.procedure
    .input(
      type({
        oauth_client_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OauthClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsOauthClientId: t.procedure
    .input(
      type({
        oauth_client_id: type('bigint | number.integer')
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
  putApiV2OauthClientsOauthClientIdGenerateSecret: t.procedure
    .input(
      type({
        oauth_client_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OauthClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClients: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    )
    .output(GlobalClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsGlobalClientId: t.procedure
    .input(
      type({
        global_client_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GlobalClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsTokenSummary: t.procedure
    .input(
      type({
        'global_client_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_expired?': 'boolean',
      }),
    )
    .output(GlobalClientsTokenSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokens: t.procedure
    .input(
      type({
        'client_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'global_client_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'all?': 'boolean',
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    )
    .output(OAuthTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      type({
        oauth_token_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OAuthTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      type({
        oauth_token_id: type('bigint | number.integer')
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
  getApiV2OauthTokensCurrent: t.procedure.output(OAuthTokenResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2OauthTokensCurrent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2OauthTokensDeleteMany: t.procedure
    .input(OAuthTokensDeleteManyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationFields: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'resolve_dc?': 'boolean',
      }),
    )
    .output(OrganizationFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationFields: t.procedure
    .input(OrganizationFieldRequestSchema)
    .output(OrganizationFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      type({
        organization_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      }),
    )
    .output(OrganizationFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      type({
        organization_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
        'organization_field?': OrganizationFieldUpdateInputSchema,
      }),
    )
    .output(OrganizationFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      type({
        organization_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsReorder: t.procedure
    .input(OrganizationFieldsReorderRequestSchema)
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMemberships: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include?': 'string',
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationMemberships: t.procedure
    .input(OrganizationMembershipRequestSchema)
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      type({
        organization_membership_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      type({
        organization_membership_id: type('bigint | number.integer')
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
  postApiV2OrganizationMembershipsCreateMany: t.procedure
    .input(OrganizationMembershipCreateManyRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsDestroyMany: t.procedure
    .input(
      type({
        'ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMergesOrganizationMergeId: t.procedure
    .input(type({ organization_merge_id: 'string' }))
    .output(OrganizationMergeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationSubscriptions: t.procedure
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationSubscriptions: t.procedure
    .input(OrganizationSubscriptionCreateRequestSchema)
    .output(OrganizationSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      type({
        organization_subscription_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      type({
        organization_subscription_id: type('bigint | number.integer')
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
  getApiV2Organizations: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Organizations: t.procedure
    .input(CreateOrganizationRequestSchema)
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationId: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(OrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationId: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'organization?': OrganizationUpdateInputSchema,
      }),
    )
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationId: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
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
  postApiV2OrganizationsOrganizationIdMerge: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'organization_merge?': type({
          'winner_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The id of the winning organization.'),
        }),
      }),
    )
    .output(OrganizationMergeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdMerges: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationMergeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdOrganizationMemberships: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRelated: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationsRelatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRequests: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'safe_update?': type('boolean | null').describe(
          'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
        ),
        'tags?': type('string[] | null | string').describe(
          'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
        ),
        'updated_stamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
          ),
        'via?': type(
          type({
            'author_zrn?': type('string | null').describe(
              'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
            ),
            'channel?': type('string | null').describe(
              'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
            ),
          }),
        )
          .or('null')
          .describe(
            'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
          ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tags?': type('string[] | null | string').describe(
          'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTickets: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTicketsCount: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'count?': type({
          'refreshed_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'value?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsers: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'role?': 'string',
        'role[]?': 'string[]',
        'permission_set?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_id?': 'string',
        'sort_by?': "'id' | 'name' | 'created_at' | 'updated_at'",
        'sort_order?': "'asc' | 'desc'",
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsersCount: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'role?': 'string',
        'role[]?': 'string[]',
        'permission_set?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsAutocomplete: t.procedure
    .input(
      type({
        name: 'string',
        'field_id?': 'string',
        'source?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsCount: t.procedure
    .input(type({ 'include_boundary_indicators?': 'boolean', 'include_item_cursors?': 'boolean' }))
    .output(CountOrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsCreateMany: t.procedure
    .input(CreateManyOrganizationsRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsCreateOrUpdate: t.procedure
    .input(CreateOrUpdateOrganizationRequestSchema)
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsDestroyMany: t.procedure
    .input(type({ 'ids?': 'string', 'external_ids?': 'string' }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsSearch: t.procedure
    .input(type({ 'external_id?': 'number.integer', 'name?': 'string' }))
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsShowMany: t.procedure
    .input(type({ 'ids?': 'string', 'external_ids?': 'string' }))
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsUpdateMany: t.procedure
    .input(
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        body: type(OrganizationBulkUpdateRequestSchema).or(OrganizationBatchUpdateRequestSchema),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Problems: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(ListTicketProblemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProblemsAutocomplete: t.procedure
    .input(type({ 'text?': 'string' }))
    .output(ListTicketProblemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PushNotificationDevicesDestroyMany: t.procedure
    .input(PushNotificationDevicesRequestSchema)
    .output(type('string').describe('empty'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Queues: t.procedure.output(QueuesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Queues: t.procedure
    .input(QueueRequestSchema)
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2QueuesQueueId: t.procedure
    .input(type({ queue_id: 'string' }))
    .output(QueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2QueuesQueueId: t.procedure
    .input(type({ queue_id: 'string', queue: QueueUpdateInputSchema }))
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2QueuesQueueId: t.procedure.input(type({ queue_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2QueuesDefinitions: t.procedure.output(DefinitionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2QueuesOrder: t.procedure.input(QueuesReorderRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2RecipientAddresses: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include?': 'string',
      }),
    )
    .output(SupportAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RecipientAddresses: t.procedure.output(SupportAddressResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      type({
        support_address_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SupportAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      type({
        support_address_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SupportAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      type({
        support_address_id: type('bigint | number.integer')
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
  putApiV2RecipientAddressesSupportAddressIdVerify: t.procedure
    .input(
      type({
        support_address_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RelationshipsDefinitionsTargetType: t.procedure
    .input(type({ target_type: 'string', 'source_type?': 'string' }))
    .output(RelationshipFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RemoteAuthentications: t.procedure
    .input(
      type({
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RemoteAuthenticationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requests: t.procedure
    .input(
      type({
        'sort_by?': 'string',
        'sort_order?': 'string',
        'status?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Requests: t.procedure
    .input(RequestCreateRequestSchema)
    .output(RequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestId: t.procedure
    .input(
      type({
        request_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RequestsRequestId: t.procedure
    .input(
      type({
        request_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'request?': RequestUpdateInputSchema,
      }),
    )
    .output(RequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdComments: t.procedure
    .input(
      type({
        request_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': 'string',
        'role?': 'string',
      }),
    )
    .output(TicketCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdCommentsTicketCommentId: t.procedure
    .input(
      type({
        request_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsCcd: t.procedure
    .input(type({ 'sort_by?': 'string', 'sort_order?': 'string' }))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsOpen: t.procedure
    .input(type({ 'sort_by?': 'string', 'sort_order?': 'string' }))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSearch: t.procedure
    .input(type({ 'query?': 'string' }))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSolved: t.procedure
    .input(type({ 'sort_by?': 'string', 'sort_order?': 'string' }))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ResourceCollections: t.procedure
    .input(type({ 'per_page?': 'number.integer >= 1' }))
    .output(ResourceCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ResourceCollections: t.procedure.output(JobStatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      type({
        resource_collection_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      type({
        resource_collection_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      type({
        resource_collection_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsUserIdInstanceValues: t.procedure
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
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsUserIdInstanceValues: t.procedure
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
        attribute_value_ids: type('string[]').describe(
          'The IDs of the attribute values to set for the agent',
        ),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsInstanceValues: t.procedure
    .input(
      type({
        'filter[agent_ids]': 'string',
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ManySkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsInstanceValuesJobs: t.procedure
    .input(BulkSkillBasedRoutingAttributeValuesRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributes: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(SkillBasedRoutingAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributes: t.procedure
    .output(SkillBasedRoutingAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeId: t.procedure
    .input(type({ attribute_id: 'string' }))
    .output(SkillBasedRoutingAttributeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeId: t.procedure
    .input(type({ attribute_id: 'string' }))
    .output(SkillBasedRoutingAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeId: t.procedure
    .input(type({ attribute_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(type({ attribute_id: 'string' }))
    .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(type({ attribute_id: 'string' }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(type({ attribute_id: 'string', attribute_value_id: 'string' }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(type({ attribute_id: 'string', attribute_value_id: 'string' }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(type({ attribute_id: 'string', attribute_value_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(type({ attribute_id: 'string', attribute_value_id: 'string' }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesDefinitions: t.procedure
    .output(SkillBasedRoutingAttributeDefinitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingRequirementsFulfilled: t.procedure
    .input(
      type({
        ticket_ids: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SkillBasedRoutingTicketFulfilledResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'attribute_value_ids?': type('string[] | null').describe(
          'The ids of the attribute values to assign. Each id must be a valid UUID. Sending `null`,\n`[]`, or omitting this field entirely clears every attribute value\ncurrently assigned. There is no way to leave the existing set unchanged while calling this endpoint\n',
        ),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatings: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
      }),
    )
    .output(SatisfactionRatingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsSatisfactionRatingId: t.procedure
    .input(
      type({
        satisfaction_rating_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SatisfactionRatingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsCount: t.procedure
    .output(SatisfactionRatingsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionReasons: t.procedure.output(SatisfactionReasonsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2SatisfactionReasonsSatisfactionReasonId: t.procedure
    .input(
      type({
        satisfaction_reason_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SatisfactionReasonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SavedSearches: t.procedure.output(SavedSearchesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2SavedSearches: t.procedure
    .input(SavedSearchInputSchema)
    .output(SavedSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SavedSearchesId: t.procedure
    .input(
      type({
        id: 'string',
        'filters?': type('string').describe(
          'A JSON-stringified array of filter field IDs to persist alongside the search. Optional.',
        ),
        name: type('string').describe(
          'The name given by the agent to the saved search. Must be 255 characters or less.',
        ),
        query: type('string').describe('The search query string. Must be 2000 characters or less.'),
        type: type("'ticket' | 'user' | 'organization' | 'side_conversation' | 'article'").describe(
          'The type of object the search applies to',
        ),
      }),
    )
    .output(SavedSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SavedSearchesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Search: t.procedure
    .input(
      type({
        query: 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'brand_id?': type("'all'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
        'include?': 'string',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchCount: t.procedure
    .input(
      type({
        query: 'string',
        'brand_id?': type("'all'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      }),
    )
    .output(SearchCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchExport: t.procedure
    .input(
      type({
        query: 'string',
        'page[size]?': 'number.integer',
        'page[after]?': 'string',
        'filter[type]': 'string',
        'include?': 'string',
      }),
    )
    .output(SearchExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SecuritySettings: t.procedure
    .input(
      type({
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SecuritySettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Sessions: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    )
    .output(SessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingAgreements: t.procedure.output(SharingAgreementsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2SharingAgreements: t.procedure
    .input(SharingAgreementCreateRequestSchema)
    .output(SharingAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      type({
        sharing_agreement_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SharingAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      type({
        sharing_agreement_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        sharing_agreement: SharingAgreementUpdateInputSchema,
      }),
    )
    .output(SharingAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      type({
        sharing_agreement_id: type('bigint | number.integer')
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
  getApiV2Skips: t.procedure
    .input(type({ 'sort_order?': "'asc' | 'desc'" }))
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Skips: t.procedure
    .input(
      type({
        'sort_order?': "'asc' | 'desc'",
        skip: type({
          'reason?': type('string').describe('Reason for skipping the ticket'),
          ticket_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the ticket to skip'),
        }),
      }),
    )
    .output(TicketSkipCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SlasPolicies: t.procedure.output(SLAPoliciesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2SlasPolicies: t.procedure
    .input(SLAPolicyRequestSchema)
    .output(SLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      type({
        sla_policy_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      type({
        sla_policy_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        sla_policy: SLAPolicyUpdateInputSchema,
      }),
    )
    .output(SLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      type({
        sla_policy_id: type('bigint | number.integer')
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
  getApiV2SlasPoliciesDefinitions: t.procedure
    .output(SLAPolicyFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesReorder: t.procedure
    .input(SLAPoliciesReorderRequestSchema)
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTickets: t.procedure
    .input(
      type({
        'sort_by?': 'string',
        'sort_order?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(SuspendedTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTicketsId: t.procedure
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
    .output(SuspendedTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsId: t.procedure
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
  putApiV2SuspendedTicketsIdRecover: t.procedure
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
    .output(RecoverSuspendedTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsAttachments: t.procedure
    .output(SuspendedTicketsAttachmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsBulkRecover: t.procedure
    .input(
      type({
        ids: 'string',
        'author?': type({
          'email?': type('string.email').describe('Email address to identify the author'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('User ID to set as the author of recovered tickets'),
        }),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsDestroyMany: t.procedure
    .input(type({ ids: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsExport: t.procedure
    .output(SuspendedTicketsExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsRecoverMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(RecoverSuspendedTicketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
      }),
    )
    .output(TagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TagsCount: t.procedure.output(TagCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TargetFailures: t.procedure.output(TargetFailuresResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TargetFailuresTargetFailureId: t.procedure
    .input(
      type({
        target_failure_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TargetFailureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Targets: t.procedure.output(TargetsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Targets: t.procedure.output(TargetResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TargetsTargetId: t.procedure
    .input(
      type({
        target_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TargetsTargetId: t.procedure
    .input(
      type({
        target_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TargetsTargetId: t.procedure
    .input(
      type({
        target_id: type('bigint | number.integer')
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
  getApiV2TaskListTemplates: t.procedure.output(TaskListTemplatesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2TaskListTemplates: t.procedure
    .input(TaskListTemplateCreateRequestSchema)
    .output(TaskListTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(type({ task_list_template_id: 'string' }))
    .output(TaskListTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(
      type({
        task_list_template_id: 'string',
        task_list_template: type({
          'description?': type('string').describe('The new description of the task list template'),
          'is_active?': type('boolean').describe('The new active status of the task list template'),
          'is_required?': type('boolean').describe('Whether the task list template is required'),
          'name?': type('string').describe('The new name of the task list template'),
          'tasks?': type(
            type(
              type(
                type({
                  _destroy: type('true').describe('If true, deletes the task'),
                  id: type('string').describe(
                    'The id of the task to delete from a task list template',
                  ),
                }).describe('Delete an existing task'),
              ).or(
                type({
                  'description?': type('string').describe('The new description of the task'),
                  id: type('string').describe('The id of the task to update'),
                  'name?': type('string').describe('The new name of the task'),
                  'position?': type('number.integer').describe(
                    'The new position of the task within the task list template',
                  ),
                  'required?': type('boolean').describe(
                    'Whether the task is required when an agent adds the task list to a ticket',
                  ),
                }).describe('Update an existing task'),
              ),
            ).or(
              type({
                'description?': type('string').describe('The description of the task'),
                name: type('string').describe('The name of the task'),
                'position?': type('number.integer').describe(
                  'The position of the task within the task list template',
                ),
                'required?': type('boolean').describe(
                  'Whether the task is required when an agent adds the task list to a ticket',
                ),
              }).describe('Create a new task'),
            ),
          )
            .array()
            .describe('Tasks to create, update, or delete for the template'),
        }),
      }),
    )
    .output(TaskListTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(type({ task_list_template_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateIdTasks: t.procedure
    .input(type({ task_list_template_id: 'string' }))
    .output(TasksByTaskListTemplateIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListId: t.procedure
    .input(type({ task_list_id: 'string' }))
    .output(TaskListInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListId: t.procedure
    .input(
      type({
        task_list_id: 'string',
        'task_list?': type({
          'description?': type('string').describe('The description of the task list'),
          'name?': type('string').describe('The name of the task list'),
        }),
      }),
    )
    .output(TaskListInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListId: t.procedure
    .input(type({ task_list_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(type({ task_list_id: 'string' }))
    .output(TaskItemInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(
      type({
        task_list_id: 'string',
        'task_item?': type({
          'description?': type('string').describe('The description of the task item'),
          name: type('string').describe('The name of the task item'),
        }),
      }),
    )
    .output(TaskItemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(type({ task_list_id: 'string', task_item_id: 'string' }))
    .output(TaskItemInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(
      type({
        task_list_id: 'string',
        task_item_id: 'string',
        'task_item?': type({
          'completed?': type('boolean').describe(
            'If true, marks the task item as complete. The response returns the completion status in `is_completed`',
          ),
          'description?': type('string').describe('The description of the task item'),
          'name?': type('string').describe('The name of the task item'),
        }),
      }),
    )
    .output(TaskItemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(type({ task_list_id: 'string', task_item_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketAudits: t.procedure
    .input(
      type({
        'page[before]?': 'string',
        'page[after]?': 'string',
        'page[size]?': 'number.integer',
      }),
    )
    .output(TicketAuditsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketContentPins: t.procedure
    .input(type({ 'ticket_id?': 'string' }))
    .output(
      type({
        'count?': type('number.integer').describe('Total number of content pins for the ticket.'),
        'ticket_content_pins?': type(TicketContentPinSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketContentPins: t.procedure
    .input(
      type({
        'ticket_content_pin?': type({
          content_id: type('string').describe('The id of the content to pin'),
          content_type: type('string').describe('The type of content being pinned.'),
          'locale?': type('string').describe(
            'The locale for the content pin. This is required only for articles.',
          ),
          ticket_id: type('string').describe(
            'The id of the ticket to which the content pin will be added',
          ),
        }),
      }),
    )
    .output(type({ 'ticket_content_pin?': TicketContentPinSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketContentPinsContentPinId: t.procedure
    .input(type({ content_pin_id: 'string' }))
    .output(type({ 'ticket_content_pin?': TicketContentPinSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFields: t.procedure
    .input(
      type({
        'locale?': 'string',
        'creator?': 'boolean',
        'active_forms_count?': 'boolean',
        'only_system_fields?': 'boolean',
        'include_anonymous_availability?': 'boolean',
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(TicketFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFields: t.procedure
    .input(TicketFieldRequestSchema)
    .output(TicketFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creator?': 'boolean',
      }),
    )
    .output(TicketFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creator?': 'boolean',
        ticket_field: TicketFieldUpdateInputSchema,
      }),
    )
    .output(TicketFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creator?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomFieldOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        custom_field_option: type({
          'id?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe(
              'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
            ),
          name: type('string').describe('The display name of the option'),
          'position?': type('number.integer').describe(
            'The position of the option in the list. Defaults to the last position when omitted on create',
          ),
          'value?': type('string').describe(
            'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
          ),
        }),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_field_option_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      type({
        ticket_field_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_field_option_id: type('bigint | number.integer')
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
  getApiV2TicketFieldsCount: t.procedure.output(TicketFieldCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2TicketFieldsReorder: t.procedure
    .input(
      type({
        ticket_field_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsShowMany: t.procedure
    .input(
      type({
        'ids?': 'string',
        'keys?': 'string',
        'creator?': 'boolean',
        'exclude_sub_selection_options?': 'boolean',
      }),
    )
    .output(TicketFieldsShowManyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatuses: t.procedure
    .input(
      type({
        'ticket_form_id?': 'string',
        'filter?': type({
          'custom_status_id?': type('string').describe(
            'Filter by custom status ID (comma-separated)',
          ),
          'id?': type('string').describe('Filter by status ID (comma-separated)'),
        }),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatusesShowMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketForms: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'end_user_visible?': 'boolean',
        'fallback_to_default?': 'boolean',
        'form_type?': "'standard' | 'service_catalog' | 'all'",
        'associated_to_brand?': 'boolean',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
        'locale?': 'string',
      }),
    )
    .output(TicketFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketForms: t.procedure
    .input(TicketFormRequestSchema)
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormId: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketFormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormId: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form: TicketFormUpdateInputSchema,
      }),
    )
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormId: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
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
  postApiV2TicketFormsTicketFormIdClone: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'prepend_clone_title?': type('boolean | null').describe(
          "If true, the copy's name is the source form's name prefixed with a localized \"Copy of\" label. If false, null or\nomitted, the copy keeps the source form's name verbatim\n",
        ),
      }),
    )
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form_status: type(TicketFormStatusesUpdateParamsSchema).array(),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form_status: type(TicketFormStatusesCreateParamsSchema).array(),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': type('string[]').describe('List of ids to delete'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form_status_id: 'string',
        ticket_form_status: type({
          '_destroy?': type('string').describe('Set to `"1"` to delete the association.'),
          'custom_status_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      type({
        ticket_form_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_form_status_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsReorder: t.procedure
    .input(ReorderTicketFormsRequestSchema)
    .output(TicketFormsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsShowMany: t.procedure
    .input(
      type({
        ids: 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
        'active?': 'boolean',
        'end_user_visible?': 'boolean',
        'fallback_to_default?': 'boolean',
        'associated_to_brand?': 'boolean',
      }),
    )
    .output(TicketFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetrics: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    )
    .output(TicketMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetricsTicketMetricId: t.procedure
    .input(type({ ticket_metric_id: 'string' }))
    .output(TicketMetricsByTicketMetricIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickets: t.procedure
    .input(
      type({
        'external_id?': 'string',
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'support_type_scope?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include?': 'string',
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tickets: t.procedure
    .input(
      type({
        'include?': 'string',
        'system_metadata?': type('unknown').describe(
          'System metadata for the request, typically set by internal clients',
        ),
        ticket: TicketObjectSchema,
      }),
    )
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
        'reduced_payload_size?': 'boolean',
        'remove_duplicate_fields?': 'boolean',
      }),
    )
    .output(TicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'system_metadata?': type('unknown').describe(
          'System metadata for the request, typically set by internal clients',
        ),
        'ticket?': TicketObjectSchema,
      }),
    )
    .output(TicketUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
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
  getApiV2TicketsTicketIdAudits: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'sort?': 'string',
        'include?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
        'filter_events?': 'string[]',
        'sort_order?': "'asc' | 'desc'",
      }),
    )
    .output(TicketAuditsResponseNoneCursorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsTicketAuditId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_audit_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketAuditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivate: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_audit_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsCount: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketAuditsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCollaborators: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ListTicketCollaboratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdComments: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_inline_images?': 'boolean',
        'include?': 'string',
        'per_page?': 'number.integer >= 1',
        'sort_order?': "'asc' | 'desc'",
        'sort?': "'created_at' | '-created_at'",
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
      }),
    )
    .output(TicketCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedact: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivate: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdRedact: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        text: type('string').describe('The word or string to permanently redact from the comment'),
      }),
    )
    .output(TicketCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCommentsCount: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketCommentsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdConversationLog: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
      }),
    )
    .output(ConversationLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdEmailCcs: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ListTicketEmailCCsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdFollowers: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ListTicketFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdGroupSlasPolicyMetrics: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'policy_metrics?': type(
          type({
            'breach_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'days?': 'number.integer',
            'hours?': 'number.integer',
            'metric?': 'string',
            'minutes?': 'number.integer',
            'stage?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdIncidents: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ListTicketIncidentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMacrosMacroIdApply: t.procedure
    .input(
      type({
        macro_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'normalize_comment?': 'boolean',
      }),
    )
    .output(MacroApplyTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdMarkAsSpam: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdMerge: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type('number.integer[]').describe('Ids of tickets to merge into the target ticket'),
        'source_comment?': type('string').describe('Private comment to add to the source ticket'),
        'source_comment_is_public?': type('boolean').describe(
          'Whether comment in source tickets are public or private',
        ),
        'target_comment?': type('string').describe('Private comment to add to the target ticket'),
        'target_comment_is_public?': type('boolean').describe(
          'Whether comment in target ticket is public or private',
        ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetricEvents: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        '[string]': type(
          type({
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'instance_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'metric?': 'string',
            'ticket_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'type?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetrics: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketMetricsByTicketMetricIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdParentTicketTasks: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ParentTicketTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdRelated: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TicketRelatedInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdSatisfactionRating: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        satisfaction_rating: SatisfactionRatingInputSchema,
      }),
    )
    .output(SatisfactionRatingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSkips: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_order?': "'asc' | 'desc'",
      }),
    )
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSlasPolicyMetrics: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'policy_metrics?': type(
          type({
            'breach_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'days?': 'number.integer',
            'hours?': 'number.integer',
            'metric?': 'string',
            'minutes?': 'number.integer',
            'stage?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTags: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdTags: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'safe_update?': type('boolean | null').describe(
          'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
        ),
        'tags?': type('string[] | null | string').describe(
          'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
        ),
        'updated_stamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
          ),
        'via?': type(
          type({
            'author_zrn?': type('string | null').describe(
              'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
            ),
            'channel?': type('string | null').describe(
              'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
            ),
          }),
        )
          .or('null')
          .describe(
            'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
          ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTags: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tags?': type('string[] | null | string').describe(
          'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTags: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tags?': 'string',
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticket: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
        subticket: type({
          'assignee_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The id of the assignee'),
          comment: type({
            body: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('The first comment body'),
            'public?': type('boolean').describe(
              'Whether the first comment is public. Defaults to false.',
            ),
          }),
          'requester_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The id of the requester. Defaults to the current user when omitted.'),
          'status?': type("'new' | 'open' | 'pending' | 'hold'").describe(
            'The initial status of the subticket. Supported values are new, open, pending, and hold.',
          ),
          subject: type('string').describe('The subject of the subticket'),
        }),
      }),
    )
    .output(SubticketCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
      }),
    )
    .output(TaskObjectLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
        link: type({
          linked_object_id: type('string').describe('The id of the existing ticket to link'),
          object_type: type("'Ticket'").describe(
            'The object type to link. The only supported value is Ticket.',
          ),
        }),
      }),
    )
    .output(TaskObjectLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkId: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        task_item_id: 'string',
        task_object_link_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TaskListByTicketIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      type({
        ticket_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'task_list?': type({
          'description?': type('string').describe('The description of the custom task list.'),
          'name?': type('string').describe(
            'The name of the custom task list. Required if `task_list_template_id` is not provided.',
          ),
          'task_list_template_id?': type('string').describe(
            'The id of the task list template to attach to the ticket. Required if not creating a custom task list.',
          ),
        }).describe(
          'To create a task list from a template, provide `task_list_template_id`.\nTo create a custom task list without a template, provide `name` (and optionally `description`).\n',
        ),
      }),
    )
    .output(TaskListCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsAutocomplete: t.procedure
    .input(
      type({
        'name?': 'string',
        'support_type_scope?': 'string',
        'field_id?': 'string',
        'source?': 'string',
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsCount: t.procedure
    .output(
      type({
        'count?': type({
          'refreshed_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'value?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsCreateMany: t.procedure
    .input(TicketsCreateRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsDestroyMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsMarkManyAsSpam: t.procedure
    .input(type({ ids: 'string' }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsMessagingConversationsConversationIdTicket: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(TicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsRecent: t.procedure.output(TicketsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TicketsShowMany: t.procedure
    .input(type({ ids: 'string', 'include?': 'string' }))
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsUpdateMany: t.procedure
    .input(type({ 'ids?': 'string', body: TicketsUpdateRequestSchema }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategories: t.procedure
    .input(
      type({
        'page?': type({ 'after?': 'string', 'before?': 'string', 'size?': 'number.integer' }),
        'sort?':
          "'position' | '-position' | 'name' | '-name' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
        'include?': "'rule_counts'",
      }),
    )
    .output(type(TriggerCategoriesResponseSchema).and(PaginationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategories: t.procedure
    .input(
      type({
        'trigger_category?': type({
          name: 'string',
          'position?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    )
    .output(TriggerCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(type({ trigger_category_id: 'string' }))
    .output(TriggerCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(type({ trigger_category_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(
      type({ trigger_category_id: 'string', 'trigger_category?': TriggerCategoryRequestSchema }),
    )
    .output(TriggerCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategoriesJobs: t.procedure
    .input(BatchJobRequestSchema)
    .output(BatchJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Triggers: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'category_id?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'include?': 'string',
      }),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Triggers: t.procedure
    .input(TriggerWithCategoryRequestSchema)
    .output(TriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerId: t.procedure
    .input(
      type({
        trigger_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TriggerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersTriggerId: t.procedure
    .input(
      type({
        trigger_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'trigger?': TriggerUpdateObjectSchema,
      }),
    )
    .output(TriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggersTriggerId: t.procedure
    .input(
      type({
        trigger_id: type('bigint | number.integer')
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
  getApiV2TriggersTriggerIdRevisions: t.procedure
    .input(
      type({
        trigger_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'cursor?': 'string',
        'order?': "'asc' | 'desc'",
        'include?': 'string',
      }),
    )
    .output(TriggerRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerIdRevisionsTriggerRevisionId: t.procedure
    .input(
      type({
        trigger_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        trigger_revision_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
      }),
    )
    .output(TriggerRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersActive: t.procedure
    .input(
      type({
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'category_id?': 'string',
      }),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersDefinitions: t.procedure.output(TriggerDefinitionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2TriggersDestroyMany: t.procedure.input(type({ ids: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TriggersLimits: t.procedure.output(TriggerLimitsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2TriggersReorder: t.procedure.input(TriggerReorderRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TriggersSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'filter?': 'string',
        'active?': 'boolean',
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
      }),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersUpdateMany: t.procedure
    .input(TriggerBulkUpdateRequestSchema)
    .output(TriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggersValidate: t.procedure
    .input(
      type({
        'fail_on_validate?': type('boolean').describe(
          'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
        ),
        'trigger?': TriggerObjectSchema,
      }),
    )
    .output(TriggerValidationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Uploads: t.procedure
    .input(type({ filename: 'string' }))
    .output(AttachmentUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UploadsToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UserFields: t.procedure
    .input(
      type({
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'resolve_dc?': 'boolean',
      }),
    )
    .output(UserFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFields: t.procedure
    .input(UserFieldRequestSchema)
    .output(UserFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldId: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      }),
    )
    .output(UserFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UserFieldsUserFieldId: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
        user_field: UserFieldUpdateInputSchema,
      }),
    )
    .output(UserFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldId: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
      }),
    )
    .output(CustomFieldOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
        custom_field_option: UserFieldOptionCreateOrUpdateInputSchema,
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
        user_field_option_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      type({
        user_field_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('string'),
        user_field_option_id: type('bigint | number.integer')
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
  putApiV2UserFieldsReorder: t.procedure
    .input(UserFieldsReorderRequestSchema)
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsShowMany: t.procedure
    .input(type({ 'keys?': 'string' }))
    .output(UserFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      type({
        'role?': 'string',
        'role[]?': 'string[]',
        'permission_set?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'external_id?': 'string',
        'include?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
        'brand_id?': type("'all'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserId: t.procedure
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
        'include?': 'string',
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserId: t.procedure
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
        user: type(UserUpdateInputSchema).and(
          type({
            'separation?': type(UserBrandSeparationInputSchema)
              .or(
                type({ scope: "'account'" }).narrow(
                  (data: unknown) =>
                    typeof data !== 'object' || data === null || Array.isArray(data),
                ),
              )
              .describe(
                'Requested separation scope for single-user Update only. Requires full\nbrand user separation and customer-directed migrations. The source\nmust be an active account-scoped end user with no confirmed brand\ninteractions, including with the destination; comment interactions\ncan also prevent a move. The destination must be active and accept\nseparated users. Identity and external-ID ownership must not conflict\nwith the proposed values, including other changes in this request.\nThe caller needs edit permission in both scopes. The update preserves\nthe user ID, finishes synchronously, and returns the normal user, not\na migration or job. No migration_id is needed. Brand-to-account and\nbrand-to-brand moves are unsupported. Repeating the current scope is\nan ordinary update. Supplying brand_id can infer scope: brand.\nIneligible moves return 422; permission failures return 403. If Search\nor side conversations cannot check eligibility, retry after 503.\nOrdinary updates remain available independently of this capability.\n',
              ),
            '+': 'delete',
          }),
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserId: t.procedure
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
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgents: t.procedure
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
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgentsBrandAgentId: t.procedure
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
        brand_agent_id: 'string',
      }),
    )
    .output(BrandAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdClone: t.procedure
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
        user: type({ separation: UserBrandSeparationInputSchema }),
      }),
    )
    .output(AdHocUserMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdComplianceDeletionStatuses: t.procedure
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
        'application?': 'string',
      }),
    )
    .output(ComplianceDeletionStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdEntitlementsFull: t.procedure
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
    .output(UserEntitlementsFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMemberships: t.procedure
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
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'include?': 'string',
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdGroupMemberships: t.procedure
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
        group_membership: type({
          'default?': type('boolean').describe(
            "If true, tickets assigned directly to the agent will assume this membership's group",
          ),
          group_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The id of a group'),
        }).describe(
          'Group membership object. Note that user_id is derived from the URL path parameter and should not be included in the request body',
        ),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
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
        group_membership_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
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
        group_membership_id: type('bigint | number.integer')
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
  putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefault: t.procedure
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
        group_membership_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroups: t.procedure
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
        'exclude_deleted?': 'boolean',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupsCount: t.procedure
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
    .output(GroupsCountObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentities: t.procedure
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
        'type?': type(
          "'agent_forwarding' | 'any_channel' | 'email' | 'facebook' | 'foreign' | 'messaging' | 'microsoft' | 'phone_number' | 'sdk' | 'twitter'",
        ).array(),
        'page?': type({
          'after?': type('string').describe('Cursor token for fetching next page'),
          'before?': type('string').describe('Cursor token for fetching previous page'),
          'size?': type('number.integer >= 1').describe('Number of records per page'),
        }),
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdIdentities: t.procedure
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
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        identity: UserIdentityCreateInputSchema,
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'identity?': type(UserIdentityUpdateInputSchema)
          .or('null | null')
          .describe(
            'The attributes to change. An explicit null is accepted and is a complete no-op: the whole update\nbranch is skipped, so unlike `{}` it does not unverify and re-mail a non-primary email identity of\nthe account owner.\n',
          ),
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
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
        user_identity_id: type('bigint | number.integer')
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
  putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdVerify: t.procedure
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
        user_identity_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdMerge: t.procedure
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
        user: type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the selected destination user'),
        }),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdMoveReferences: t.procedure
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
        'brand?': type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of an active brand in the account, not the account-scope ID zero'),
        }).describe(
          'Selects the brand whose references move. Explicit selection is recommended.\nIf brand.id is omitted, the API uses the source brand for a brand-to-account\nmove, otherwise the destination brand. When the destination is brand-scoped,\nthis must identify that same brand.\n',
        ),
        user: type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the existing destination user in the account'),
        }),
      }),
    )
    .output(UserMoveReferencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMemberships: t.procedure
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
        'include?': 'string',
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdOrganizationMemberships: t.procedure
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
        organization_membership: UserOrganizationMembershipInputSchema,
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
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
        organization_membership_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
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
        organization_membership_id: type('bigint | number.integer')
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
  putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefault: t.procedure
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
        organization_membership_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationSubscriptions: t.procedure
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
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizations: t.procedure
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
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'sort?': 'string',
        'include_boundary_indicators?': 'boolean',
        'include_item_cursors?': 'boolean',
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationsOrganizationId: t.procedure
    .input(
      type({
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
  putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefault: t.procedure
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
        organization_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationsCount: t.procedure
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
    .output(CountOrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdPassword: t.procedure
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
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdPassword: t.procedure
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
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdPasswordRequirements: t.procedure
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
    .output(UserPasswordRequirementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRelated: t.procedure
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
    .output(UserRelatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRequests: t.procedure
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
        'sort_by?': 'string',
        'sort_order?': 'string',
        'status?': 'string',
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSessions: t.procedure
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
    .output(SessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessions: t.procedure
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
  getApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      type({
        session_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    .output(SessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      type({
        session_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
  getApiV2UsersUserIdSkips: t.procedure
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
        'sort_order?': "'asc' | 'desc'",
      }),
    )
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSuspension: t.procedure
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
    .output(SuspensionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdSuspension: t.procedure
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
        suspension: type({
          'additional_comments?': 'string',
          'reason?':
            "'abusive_language' | 'uncooperative' | 'impersonating_others' | 'extended_leave' | 'parental_time_off' | 'sabbatical' | 'other_reason'",
          'suspended_channels?': type(type("'all' | 'messaging'").array())
            .and(type('unknown[] == 1'))
            .describe(
              'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
            ),
        }),
      }),
    )
    .output(SuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdSuspension: t.procedure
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
        suspension: type({
          'additional_comments?': 'string',
          'reason?':
            "'abusive_language' | 'uncooperative' | 'impersonating_others' | 'extended_leave' | 'parental_time_off' | 'sabbatical' | 'other_reason'",
          'suspended_by_actor_zrn?': type('string').describe(
            "The Zendesk resource name (ZRN) of the system actor creating the suspension, such as the messaging trigger subsystem. Only usable by system users; agents don't set this.",
          ),
          'suspended_channels?': type(type("'all' | 'messaging'").array())
            .and(type('unknown[] == 1'))
            .describe(
              'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
            ),
        }),
      }),
    )
    .output(SuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSuspension: t.procedure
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
  getApiV2UsersUserIdTags: t.procedure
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
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdTags: t.procedure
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
        'safe_update?': type('boolean | null').describe(
          'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
        ),
        'tags?': type('string[] | null | string').describe(
          'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
        ),
        'updated_stamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
          ),
        'via?': type(
          type({
            'author_zrn?': type('string | null').describe(
              'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
            ),
            'channel?': type('string | null').describe(
              'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
            ),
          }),
        )
          .or('null')
          .describe(
            'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
          ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdTags: t.procedure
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
        'tags?': type('string[] | null | string').describe(
          'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdTags: t.procedure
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
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssigned: t.procedure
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
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssignedCount: t.procedure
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
    .output(
      type({
        'count?': type({
          'refreshed_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'value?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcd: t.procedure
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
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcdCount: t.procedure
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
    .output(
      type({
        'count?': type({
          'refreshed_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'value?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsFollowed: t.procedure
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
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'exclude_archived?': 'boolean',
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsRequested: t.procedure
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
        'sort_by?':
          "'id' | 'subject' | 'deleted_at' | 'created_at' | 'updated_at' | 'status' | 'requester' | 'requester.name' | 'group' | 'assignee' | 'assignee.name'",
        'sort_order?': "'asc' | 'desc'",
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'include?': 'string',
        'exclude_archived?': 'boolean',
        'exclude_count?': 'boolean',
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAutocomplete: t.procedure
    .input(
      type({
        'name?': 'string',
        'phone?': 'string',
        'filter?': "'assignable' | 'requester'",
        'field_id?': 'string',
        'source?': 'string',
        'include?': 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'brand_id?': type("'all'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersAutocomplete: t.procedure
    .input(
      type({
        'include?': 'string',
        'filter?': 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'brand_id?': type("'all'")
          .or(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
          .describe(
            'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
          ),
        'field_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Field ID for lookup relationship autocomplete'),
        'name?': type('string').describe('The name to search for the user'),
        'phone?': type('string').describe('The phone number to search for the user'),
        'source?': type('string').describe('Source for lookup relationship autocomplete'),
      }),
    )
    .output(UsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCount: t.procedure
    .input(
      type({
        'role?': 'string',
        'role[]?': 'string[]',
        'permission_set?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'brand_id?': type("'all'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      }),
    )
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateMany: t.procedure
    .input(UsersRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateOrUpdate: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateOrUpdateMany: t.procedure
    .input(UsersRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersDestroyMany: t.procedure
    .input(
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        'brand_id?': type("'0'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersLogoutMany: t.procedure
    .input(type({ 'ids?': 'string' }))
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(CurrentUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeOauthClients: t.procedure.output(OAuthClientsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeSession: t.procedure.output(SessionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeSessionRenew: t.procedure.output(RenewSessionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeSettings: t.procedure.output(UserSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2UsersMeSettings: t.procedure
    .input(UserSettingsUpdateRequestSchema)
    .output(UserSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersRequestCreate: t.procedure
    .input(UserRequestSchema)
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersSearch: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1',
        'query?': 'string',
        'external_id?': 'string',
        'brand_id?': type("'all'").or(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ),
        'include?': 'string',
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersShowMany: t.procedure
    .input(
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        'include_deleted?': 'boolean',
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUpdateMany: t.procedure
    .input(
      type({
        'ids?': 'string',
        'external_ids?': 'string',
        'brand_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type(UserUpdateRequestSchema).or(UsersRequestSchema),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Views: t.procedure
    .input(
      type({
        'access?': 'string',
        'active?': 'boolean',
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': 'string',
        'sort_by?': 'string',
        'sort_order?': 'string',
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
      }),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Views: t.procedure
    .input(ViewRequestSchema)
    .output(ViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewId: t.procedure
    .input(
      type({
        view_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or("'incoming' | 'my' | 'my_groups'"),
        'include?': 'string',
      }),
    )
    .output(ViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsViewId: t.procedure
    .input(
      type({
        view_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or("'incoming' | 'my' | 'my_groups'"),
        view: ViewUpdateInputSchema,
      }),
    )
    .output(ViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsViewId: t.procedure
    .input(
      type({
        view_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or("'incoming' | 'my' | 'my_groups'"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdCount: t.procedure
    .input(
      type({
        view_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or("'incoming' | 'my' | 'my_groups'"),
      }),
    )
    .output(ViewCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExecute: t.procedure
    .input(
      type({
        view_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or("'incoming' | 'my' | 'my_groups'"),
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
        'exclude?': 'string',
        'group_by?': 'string',
      }),
    )
    .output(ViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExport: t.procedure
    .input(
      type({
        view_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ViewExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdTickets: t.procedure
    .input(
      type({
        view_id: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or("'incoming' | 'my' | 'my_groups'"),
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsActive: t.procedure
    .input(
      type({
        'access?': 'string',
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsCompact: t.procedure.output(ViewsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ViewsCount: t.procedure.output(ViewsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ViewsCountMany: t.procedure
    .input(type({ ids: 'string' }))
    .output(ViewCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsDefinitions: t.procedure
    .output(
      type({
        'definitions?': type({
          'conditions_all?': 'unknown[]',
          'conditions_any?': 'unknown[]',
          'groupables?': 'unknown[]',
          'output?': 'unknown[]',
          'sortables?': 'unknown[]',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsDestroyMany: t.procedure.input(type({ ids: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2ViewsPreview: t.procedure
    .input(
      type({
        'page?': type(
          type('number.integer').describe(
            'Traditional offset pagination page number (non-negative integer)',
          ),
        ).or(
          type({
            'after?': type('string').describe('Cursor token for next page'),
            'before?': type('string').describe('Cursor token for previous page'),
            'size?': type('number.integer >= 1').describe('Number of records per page'),
          }).describe('Cursor pagination parameters (JSON:API style)'),
        ),
        'per_page?': 'number.integer >= 1',
        'include?': 'string',
        'exclude?': 'string',
        '_include_archive?': type('boolean').describe(
          'Internal. Whether archived tickets are included in the preview. Defaults to false',
        ),
        'paginate?': type('boolean').describe(
          'When true, the preview results are paginated using the `page` and `per_page` query parameters',
        ),
        view: ViewPreviewInputSchema,
      }),
    )
    .output(ViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ViewsPreviewCount: t.procedure
    .input(ViewPreviewCountRequestSchema)
    .output(ViewCountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsSearch: t.procedure
    .input(
      type({
        query: 'string',
        'access?': 'string',
        'active?': 'boolean',
        'group_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort_by?': 'string',
        'sort_order?': 'string',
        'include?': 'string',
      }),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsShowMany: t.procedure
    .input(type({ ids: 'string', 'active?': 'boolean' }))
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsUpdateMany: t.procedure.output(ViewsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Workspaces: t.procedure.output(WorkspaceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Workspaces: t.procedure
    .input(type({ 'workspace?': WorkspaceInputSchema }))
    .output(type({ 'workspace?': WorkspaceObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspace_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'workspace?': WorkspaceObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspace_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workspace?': WorkspaceInputSchema,
      }),
    )
    .output(type({ 'workspace?': WorkspaceObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspace_id: type('bigint | number.integer')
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
  deleteApiV2WorkspacesDestroyMany: t.procedure
    .input(
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesReorder: t.procedure
    .input(type({ 'ids?': 'number[]' }))
    .output(type('string').describe('Empty response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
