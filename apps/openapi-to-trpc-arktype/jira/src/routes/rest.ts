import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddGroupBeanSchema,
  AnnouncementBannerConfigurationSchema,
  AnnouncementBannerConfigurationUpdateSchema,
  ApplicationPropertySchema,
  ApplicationRoleSchema,
  ApplicationSchema,
  ArchiveIssueAsyncRequestSchema,
  ArchivedIssuesFilterRequestSchema,
  AssociateSecuritySchemeWithProjectDetailsSchema,
  AttachmentArchiveImplSchema,
  AttachmentArchiveMetadataReadableSchema,
  AttachmentMetadataSchema,
  AttachmentSchema,
  AttachmentSettingsSchema,
  AuditPageSchema,
  AuditRecordsSchema,
  AutoCompleteSuggestionsSchema,
  AvailableDashboardGadgetsResponseSchema,
  AvatarSchema,
  AvatarUrlsBeanSchema,
  AvatarsSchema,
  BulkAgentSessionsResponseSchema,
  BulkChangelogRequestBeanSchema,
  BulkChangelogResponseBeanSchema,
  BulkEditGetFieldsSchema,
  BulkEditShareableEntityRequestSchema,
  BulkEditShareableEntityResponseSchema,
  BulkFetchIssueRequestBeanSchema,
  BulkIssueIsWatchingSchema,
  BulkIssueResultsSchema,
  BulkOperationProgressSchema,
  BulkPermissionGrantsSchema,
  BulkPermissionsRequestBeanSchema,
  BulkPolicyOperationResponseSchema,
  BulkRedactionRequestSchema,
  BulkStartAgentSessionsBatchRequestSchema,
  BulkStartUniformAgentSessionsRequestSchema,
  BulkTransitionGetAvailableTransitionsSchema,
  BulkWorklogKeyRequestBeanSchema,
  BulkWorklogKeyResponseBeanSchema,
  ChangedWorklogsSchema,
  ColumnItemSchema,
  CommentSchema,
  ComponentIssuesCountSchema,
  ConfigurationSchema,
  ConnectCustomFieldValuesSchema,
  ConnectModulesSchema,
  ContainerForProjectFeaturesSchema,
  ContainerForRegisteredWebhooksSchema,
  ContainerForWebhookIDsSchema,
  ContainerOfWorkflowSchemeAssociationsSchema,
  ContextDefaultValueUpdateSchema,
  ContextualConfigurationSchema,
  ConvertedJQLQueriesSchema,
  CreateCrossProjectReleaseRequestSchema,
  CreateCustomFieldContextSchema,
  CreateCustomFieldRequestSchema,
  CreateExclusionRulesRequestSchema,
  CreateFieldAssociationSchemeRequestSchema,
  CreateFieldAssociationSchemeResponseSchema,
  CreateIssueSecuritySchemeDetailsSchema,
  CreateIssueSourceRequestSchema,
  CreateNotificationSchemeDetailsSchema,
  CreatePermissionRequestSchema,
  CreatePriorityDetailsSchema,
  CreatePrioritySchemeDetailsSchema,
  CreateProjectDetailsSchema,
  CreateResolutionDetailsSchema,
  CreateSchedulingRequestSchema,
  CreateUiModificationDetailsSchema,
  CreateUpdateRoleRequestBeanSchema,
  CreatedIssueSchema,
  CreatedIssuesSchema,
  CustomFieldContextDefaultValueSchema,
  CustomFieldCreatedContextOptionsListSchema,
  CustomFieldDefinitionJsonBeanSchema,
  CustomFieldOptionCreateSchema,
  CustomFieldOptionSchema,
  CustomFieldOptionUpdateSchema,
  CustomFieldReplacementSchema,
  CustomFieldUpdatedContextOptionsListSchema,
  CustomFieldValueUpdateSchema,
  DashboardGadgetPositionSchema,
  DashboardGadgetResponseSchema,
  DashboardGadgetSchema,
  DashboardSchema,
  DataClassificationLevelsBeanSchema,
  DefaultShareScopeSchema,
  DefaultWorkflowEditorResponseSchema,
  DefaultWorkflowSchema,
  DeleteFieldAssociationSchemeResponseSchema,
  EditTemplateRequestSchema,
  EntityPropertyDetailsSchema,
  EntityPropertySchema,
  ErrorCollectionSchema,
  ExportArchivedIssuesTaskProgressResponseSchema,
  FailedWebhooksSchema,
  FieldAssociationsRequestSchema,
  FieldConfigurationDetailsSchema,
  FieldConfigurationItemSchema,
  FieldConfigurationSchema,
  FieldConfigurationSchemeProjectAssociationSchema,
  FieldConfigurationSchemeSchema,
  FieldConfigurationToIssueTypeMappingSchema,
  FieldDetailsSchema,
  FieldSchemeToFieldsResponseSchema,
  FieldSchemeToProjectsRequestSchema,
  FieldSchemeToProjectsResponseSchema,
  FieldUpdateOperationSchema,
  FilterSchema,
  FilterSubscriptionsListSchema,
  ForgePanelProjectPinAsyncResponseSchema,
  ForgePanelProjectPinRequestSchema,
  ForgePanelProjectPinStatusRequestSchema,
  ForgePanelProjectPinStatusResponseSchema,
  FoundGroupsSchema,
  FoundUsersAndGroupsSchema,
  FoundUsersSchema,
  GetAtlassianTeamResponseSchema,
  GetFieldAssociationParametersResponseSchema,
  GetFieldAssociationSchemeByIdResponseSchema,
  GetPlanOnlyTeamResponseSchema,
  GetPlanResponseSchema,
  GroupNameSchema,
  GroupSchema,
  HistoryMetadataSchema,
  IssueArchivalSyncRequestSchema,
  IssueArchivalSyncResponseSchema,
  IssueBeanSchema,
  IssueBulkDeletePayloadSchema,
  IssueBulkEditPayloadSchema,
  IssueBulkMovePayloadSchema,
  IssueBulkTransitionPayloadSchema,
  IssueBulkWatchOrUnwatchPayloadSchema,
  IssueCreateMetadataSchema,
  IssueEntityPropertiesSchema,
  IssueEventSchema,
  IssueFieldOptionConfigurationSchema,
  IssueFieldOptionSchema,
  IssueFilterForBulkPropertySetSchema,
  IssueLimitReportResponseBeanSchema,
  IssueLinkSchema,
  IssueLinkTypeSchema,
  IssueLinkTypesSchema,
  IssueListSchema,
  IssueMatchesSchema,
  IssuePickerSuggestionsSchema,
  IssueTransitionSchema,
  IssueTypeCreateBeanSchema,
  IssueTypeDetailsSchema,
  IssueTypeSchemeDetailsSchema,
  IssueTypeSchemeIDSchema,
  IssueTypeSchemeProjectAssociationSchema,
  IssueTypeScreenSchemeDetailsSchema,
  IssueTypeScreenSchemeIdSchema,
  IssueTypeScreenSchemeMappingSchema,
  IssueTypeScreenSchemeProjectAssociationSchema,
  IssueTypeWithStatusSchema,
  IssueTypeWorkflowMappingSchema,
  IssueTypesWorkflowMappingSchema,
  IssueUpdateMetadataSchema,
  IssuesAndJQLQueriesSchema,
  IssuesUpdateBeanSchema,
  JExpEvaluateJiraExpressionResultBeanSchema,
  JQLCountRequestBeanSchema,
  JQLCountResultsBeanSchema,
  JQLPersonalDataMigrationRequestSchema,
  JQLReferenceDataSchema,
  JiraExpressionEvalContextBeanSchema,
  JiraExpressionEvaluateContextBeanSchema,
  JiraExpressionResultSchema,
  JiraExpressionsAnalysisSchema,
  JiraStatusSchema,
  JqlFunctionPrecomputationGetByIdResponseSchema,
  JqlFunctionPrecomputationUpdateBeanSchema,
  JqlFunctionPrecomputationUpdateResponseSchema,
  JqlQueriesToSanitizeSchema,
  LicenseMetricSchema,
  LicenseSchema,
  LinkIssueRequestJsonBeanSchema,
  LocaleSchema,
  MinimalFieldSchemeToFieldsResponseSchema,
  MultiIssueEntityPropertiesSchema,
  MultipleCustomFieldValuesUpdateSchema,
  NewUserDetailsSchema,
  NotificationRecipientsRestrictionsSchema,
  NotificationRecipientsSchema,
  NotificationSchemeEventDetailsSchema,
  NotificationSchemeIdSchema,
  NotificationSchemeSchema,
  OperationMessageSchema,
  PageBean2ComponentJsonBeanSchema,
  PageBean2FieldAssociationSchemeFieldSearchResultSchema,
  PageBean2FieldAssociationSchemeProjectSearchResultSchema,
  PageBean2GetFieldAssociationSchemeResponseSchema,
  PageBean2GetProjectsWithFieldSchemesResponseSchema,
  PageBean2JqlFunctionPrecomputationBeanSchema,
  PageBean2ProjectFieldBeanSchema,
  PageBeanBulkContextualConfigurationSchema,
  PageBeanChangelogSchema,
  PageBeanCommentSchema,
  PageBeanComponentWithIssueCountSchema,
  PageBeanContextDefaultValuesSchema,
  PageBeanContextForProjectAndIssueTypeSchema,
  PageBeanContextSchema,
  PageBeanContextualConfigurationSchema,
  PageBeanCustomFieldContextDefaultValueSchema,
  PageBeanCustomFieldContextOptionSchema,
  PageBeanCustomFieldContextProjectMappingSchema,
  PageBeanCustomFieldContextSchema,
  PageBeanDashboardSchema,
  PageBeanFieldConfigurationDetailsSchema,
  PageBeanFieldConfigurationIssueTypeItemSchema,
  PageBeanFieldConfigurationItemSchema,
  PageBeanFieldConfigurationSchemeProjectsSchema,
  PageBeanFieldConfigurationSchemeSchema,
  PageBeanFieldProjectAssociationSchema,
  PageBeanFieldSchema,
  PageBeanFilterDetailsSchema,
  PageBeanGroupDetailsSchema,
  PageBeanIssueFieldOptionSchema,
  PageBeanIssueSecurityLevelMemberSchema,
  PageBeanIssueSecuritySchemeToProjectMappingSchema,
  PageBeanIssueTypeSchemeMappingSchema,
  PageBeanIssueTypeSchemeProjectsSchema,
  PageBeanIssueTypeSchemeSchema,
  PageBeanIssueTypeScreenSchemeItemSchema,
  PageBeanIssueTypeScreenSchemeSchema,
  PageBeanIssueTypeScreenSchemesProjectsSchema,
  PageBeanIssueTypeToContextMappingSchema,
  PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema,
  PageBeanNotificationSchemeSchema,
  PageBeanPrioritySchema,
  PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
  PageBeanPriorityWithSequenceSchema,
  PageBeanProjectDetailsSchema,
  PageBeanProjectSchema,
  PageBeanResolutionJsonBeanSchema,
  PageBeanScreenSchema,
  PageBeanScreenSchemeSchema,
  PageBeanScreenWithTabSchema,
  PageBeanSecurityLevelMemberSchema,
  PageBeanSecurityLevelSchema,
  PageBeanSecuritySchemeWithProjectsSchema,
  PageBeanStringSchema,
  PageBeanUiModificationDetailsSchema,
  PageBeanUserDetailsSchema,
  PageBeanUserKeySchema,
  PageBeanUserSchema,
  PageBeanVersionSchema,
  PageBeanWebhookSchema,
  PageBeanWorkflowSchema,
  PageBeanWorkflowSchemeSchema,
  PageBeanWorkflowTransitionRulesSchema,
  PageOfChangelogsSchema,
  PageOfCommentsSchema,
  PageOfCreateMetaIssueTypeWithFieldSchema,
  PageOfCreateMetaIssueTypesSchema,
  PageOfDashboardsSchema,
  PageOfStatusesSchema,
  PageOfWorklogsSchema,
  PageWithCursorGetPlanResponseForPageSchema,
  PageWithCursorGetTeamResponseForPageSchema,
  ParameterRemovalDetailsSchema,
  ParsedJqlQueriesSchema,
  PermissionGrantSchema,
  PermissionGrantsSchema,
  PermissionHolderSchema,
  PermissionSchemeSchema,
  PermissionSchemesSchema,
  PermissionsKeysBeanSchema,
  PermissionsSchema,
  PermittedProjectsSchema,
  PolicySummaryResponseSchema,
  PriorityIdSchema,
  PriorityMappingSchema,
  PrioritySchema,
  PrioritySchemeIdSchema,
  ProjectAvatarsSchema,
  ProjectCategorySchema,
  ProjectComponentSchema,
  ProjectCustomTemplateCreateRequestDTOSchema,
  ProjectDataPoliciesSchema,
  ProjectEmailAddressSchema,
  ProjectIdentifiersSchema,
  ProjectIssueSecurityLevelsSchema,
  ProjectIssueTypeHierarchySchema,
  ProjectIssueTypeMappingSchema,
  ProjectRoleDetailsSchema,
  ProjectRoleSchema,
  ProjectSchema,
  ProjectTemplateModelSchema,
  ProjectTypeSchema,
  PropertyKeysSchema,
  RedactionJobStatusResponseSchema,
  RemoteIssueLinkIdentifiesSchema,
  RemoteIssueLinkSchema,
  RemoteObjectSchema,
  RemoveFieldAssociationsRequestItemSchema,
  ReorderIssuePrioritiesSchema,
  ReorderIssueResolutionsRequestSchema,
  ResolutionIdSchema,
  ResolutionSchema,
  SanitizedJqlQueriesSchema,
  SaveTemplateRequestSchema,
  SaveTemplateResponseSchema,
  ScopeSchema,
  ScreenDetailsSchema,
  ScreenSchema,
  ScreenSchemeDetailsSchema,
  ScreenSchemeIdSchema,
  ScreenableFieldSchema,
  ScreenableTabSchema,
  SearchAndReconcileRequestBeanSchema,
  SearchAndReconcileResultsSchema,
  SearchAutoCompleteFilterSchema,
  SearchRequestBeanSchema,
  SearchResultsSchema,
  SecurityLevelSchema,
  SecuritySchemeIdSchema,
  SecuritySchemeLevelBeanSchema,
  SecuritySchemeLevelMemberBeanSchema,
  SecuritySchemeSchema,
  SecuritySchemesSchema,
  ServerInformationSchema,
  ServiceRegistrySchema,
  SetDefaultLevelsRequestSchema,
  SetDefaultPriorityRequestSchema,
  SetDefaultResolutionRequestSchema,
  SharePermissionSchema,
  SimpleLinkSchema,
  SimpleListWrapperApplicationRoleSchema,
  SimpleListWrapperGroupNameSchema,
  StatePolicyDocumentSchema,
  StatePolicyRuleSchema,
  StatusCategorySchema,
  StatusCreateRequestSchema,
  StatusDetailsSchema,
  StatusMappingSchema,
  StatusProjectIssueTypeUsageDTOSchema,
  StatusProjectUsageDTOSchema,
  StatusUpdateRequestSchema,
  StatusWorkflowUsageDTOSchema,
  StreamingResponseBodySchema,
  StringListSchema,
  SubmittedBulkOperationSchema,
  SuggestedMappingsRequestBeanSchema,
  SystemAvatarsSchema,
  TaskProgressBeanObjectSchema,
  TaskProgressSchema,
  TimeTrackingConfigurationSchema,
  TimeTrackingProviderSchema,
  TransitionsSchema,
  UiModificationContextDetailsSchema,
  UiModificationIdentifiersSchema,
  UnrestrictedUserEmailSchema,
  UpdateFieldAssociationSchemeResponseSchema,
  UpdateFieldAssociationsRequestItemSchema,
  UpdateFieldConfigurationSchemeDetailsSchema,
  UpdateFieldSchemeParametersRequestSchema,
  UpdateFieldSchemeParametersResponseSchema,
  UpdatePrioritiesInSchemeRequestBeanSchema,
  UpdatePrioritySchemeResponseBeanSchema,
  UpdateProjectsInSchemeRequestBeanSchema,
  UpdateScreenTypesSchema,
  UpdatedProjectCategorySchema,
  UserDetailsSchema,
  UserListSchema,
  UserMigrationBeanSchema,
  UserSchema,
  VersionApproverSchema,
  VersionIssueCountsSchema,
  VersionIssuesStatusSchema,
  VersionRelatedWorkSchema,
  VersionSchema,
  VersionUnresolvedIssuesCountSchema,
  VisibilitySchema,
  VotesSchema,
  WatchersSchema,
  WebhookRegistrationDetailsSchema,
  WebhooksExpirationDateSchema,
  WorkflowCapabilitiesSchema,
  WorkflowCopyRequestSchema,
  WorkflowCreateRequestSchema,
  WorkflowCreateResponseSchema,
  WorkflowCreateValidateRequestSchema,
  WorkflowHistoryListResponseDTOSchema,
  WorkflowHistoryReadRequestSchema,
  WorkflowHistoryReadResponseDTOSchema,
  WorkflowPreviewRequestSchema,
  WorkflowPreviewResponseSchema,
  WorkflowProjectIssueTypeUsageDTOSchema,
  WorkflowProjectUsageDTOSchema,
  WorkflowReadRequestSchema,
  WorkflowReadResponseSchema,
  WorkflowRulesSearchDetailsSchema,
  WorkflowRulesSearchSchema,
  WorkflowSchemeProjectAssociationSchema,
  WorkflowSchemeProjectSwitchBeanSchema,
  WorkflowSchemeProjectUsageDTOSchema,
  WorkflowSchemeReadRequestSchema,
  WorkflowSchemeReadResponseSchema,
  WorkflowSchemeSchema,
  WorkflowSchemeUpdateRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsResponseSchema,
  WorkflowSchemeUsageDTOSchema,
  WorkflowSearchResponseSchema,
  WorkflowTransitionRulesUpdateErrorsSchema,
  WorkflowTransitionRulesUpdateSchema,
  WorkflowUpdateRequestSchema,
  WorkflowUpdateResponseSchema,
  WorkflowUpdateValidateRequestBeanSchema,
  WorkflowValidationErrorListSchema,
  WorkflowsWithTransitionRulesDetailsSchema,
  WorklogSchema,
  WorkspaceDataPolicySchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  postRestApi3AgentsBulkInvokeBatch: t.procedure
    .input(BulkStartAgentSessionsBatchRequestSchema)
    .output(BulkAgentSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AgentsBulkInvokeUniform: t.procedure
    .input(BulkStartUniformAgentSessionsRequestSchema)
    .output(BulkAgentSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AnnouncementBanner: t.procedure
    .output(AnnouncementBannerConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AnnouncementBanner: t.procedure
    .input(AnnouncementBannerConfigurationUpdateSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldContextConfigurationList: t.procedure
    .input(
      type({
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'fieldContextId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'issueId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'projectKeyOrId?': 'string',
        'issueTypeId?': 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        fieldIdsOrKeys: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
          ),
      }),
    )
    .output(PageBeanBulkContextualConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldValue: t.procedure
    .input(
      type({
        'generateChangelog?': 'boolean',
        'generateAppEvents?': 'boolean',
        'updates?': type(MultipleCustomFieldValuesUpdateSchema).array(),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      type({
        fieldIdOrKey: 'string',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'fieldContextId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'issueId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'projectKeyOrId?': 'string',
        'issueTypeId?': 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanContextualConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      type({
        fieldIdOrKey: 'string',
        configurations: type(type(ContextualConfigurationSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The list of custom field configuration details.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyValue: t.procedure
    .input(
      type({
        fieldIdOrKey: 'string',
        'generateChangelog?': 'boolean',
        'generateAppEvents?': 'boolean',
        'updates?': type(CustomFieldValueUpdateSchema)
          .array()
          .describe('The list of custom field update details.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationProperties: t.procedure
    .input(type({ 'key?': 'string', 'permissionLevel?': 'string', 'keyFilter?': 'string' }))
    .output(type(ApplicationPropertySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationPropertiesAdvancedSettings: t.procedure
    .output(type(ApplicationPropertySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ApplicationPropertiesId: t.procedure
    .input(type({ id: 'string', 'value?': type('string').describe('The new value.') }))
    .output(ApplicationPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Applicationrole: t.procedure.output(type(ApplicationRoleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ApplicationroleKey: t.procedure
    .input(type({ key: 'string' }))
    .output(ApplicationRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentContentId: t.procedure
    .input(type({ id: 'string', 'redirect?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentMeta: t.procedure.output(AttachmentSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3AttachmentThumbnailId: t.procedure
    .input(
      type({
        id: 'string',
        'redirect?': 'boolean',
        'fallbackToDefault?': 'boolean',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentId: t.procedure
    .input(type({ id: 'string' }))
    .output(AttachmentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3AttachmentId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3AttachmentIdExpandHuman: t.procedure
    .input(type({ id: 'string' }))
    .output(AttachmentArchiveMetadataReadableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentIdExpandRaw: t.procedure
    .input(type({ id: 'string' }))
    .output(AttachmentArchiveImplSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AuditingRecord: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'from?': 'string',
        'to?': 'string',
      }),
    )
    .output(AuditRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AvatarTypeSystem: t.procedure
    .input(type({ type: "'issuetype' | 'project' | 'user' | 'priority'" }))
    .output(SystemAvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesDelete: t.procedure
    .input(IssueBulkDeletePayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkIssuesFields: t.procedure
    .input(
      type({
        issueIdsOrKeys: 'string',
        'searchText?': 'string',
        'endingBefore?': 'string',
        'startingAfter?': 'string',
      }),
    )
    .output(BulkEditGetFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesFields: t.procedure
    .input(IssueBulkEditPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesMove: t.procedure
    .input(IssueBulkMovePayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkIssuesTransition: t.procedure
    .input(
      type({ issueIdsOrKeys: 'string', 'endingBefore?': 'string', 'startingAfter?': 'string' }),
    )
    .output(BulkTransitionGetAvailableTransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesTransition: t.procedure
    .input(IssueBulkTransitionPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesUnwatch: t.procedure
    .input(IssueBulkWatchOrUnwatchPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesWatch: t.procedure
    .input(IssueBulkWatchOrUnwatchPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkQueueTaskId: t.procedure
    .input(type({ taskId: 'string' }))
    .output(BulkOperationProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ChangelogBulkfetch: t.procedure
    .input(BulkChangelogRequestBeanSchema)
    .output(BulkChangelogResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ClassificationLevels: t.procedure
    .input(
      type({
        'status?': type(
          type("'PUBLISHED' | 'ARCHIVED' | 'DRAFT'").describe(
            'The status of the project classification.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'orderBy?': "'rank' | '-rank' | '+rank'",
      }),
    )
    .output(DataClassificationLevelsBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3CommentList: t.procedure
    .input(
      type({
        'expand?': 'string',
        ids: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The list of comment IDs. A maximum of 1000 IDs can be specified.'),
      }),
    )
    .output(PageBeanCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdProperties: t.procedure
    .input(type({ commentId: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(type({ commentId: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(type({ commentId: 'string', propertyKey: 'string', body: 'unknown' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(type({ commentId: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Component: t.procedure
    .input(
      type({
        'projectIdsOrKeys?': 'string[]',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orderBy?': "'description' | '-description' | '+description' | 'name' | '-name' | '+name'",
        'query?': 'string',
      }),
    )
    .output(PageBean2ComponentJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Component: t.procedure
    .input(ProjectComponentSchema)
    .output(ProjectComponentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentId: t.procedure
    .input(type({ id: 'string' }))
    .output(ProjectComponentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ComponentId: t.procedure
    .input(
      type({
        id: 'string',
        'ari?': type('string').describe(
          "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
        ),
        'assignee?': UserSchema.describe(
          'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
        ),
        'assigneeType?': type(
          "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
        ).describe(
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
        ),
        'description?': type('string').describe(
          'The description for the component. Optional when creating or updating a component.',
        ),
        'isAssigneeTypeValid?': type('boolean').describe(
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        ),
        'lead?': UserSchema.describe("The user details for the component's lead user."),
        'leadAccountId?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
          ),
        'leadUserName?': type('string').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
        ),
        'name?': type('string').describe(
          'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
        ),
        'project?': type('string').describe(
          "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
        ),
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the project the component is assigned to.'),
        'realAssignee?': UserSchema.describe(
          'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
        ),
        'realAssigneeType?': type(
          "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
        ).describe(
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        ),
        'self?': type('string.url').describe('The URL of the component.'),
      }),
    )
    .output(ProjectComponentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ComponentId: t.procedure
    .input(type({ id: 'string', 'moveIssuesTo?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentIdRelatedIssueCounts: t.procedure
    .input(type({ id: 'string' }))
    .output(ComponentIssuesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemes: t.procedure
    .input(
      type({
        'projectId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'query?': 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100',
      }),
    )
    .output(PageBean2GetFieldAssociationSchemeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemes: t.procedure
    .input(CreateFieldAssociationSchemeRequestSchema)
    .output(CreateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFields: t.procedure
    .input(type({ '[string]': type(UpdateFieldAssociationsRequestItemSchema).array() }))
    .output(FieldSchemeToFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFields: t.procedure
    .input(type({ '[string]': RemoveFieldAssociationsRequestItemSchema }))
    .output(MinimalFieldSchemeToFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(type({ '[string]': type(UpdateFieldSchemeParametersRequestSchema).array() }))
    .output(UpdateFieldSchemeParametersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(type({ '[string]': type(ParameterRemovalDetailsSchema).array() }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesProjects: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100',
        projectId: type(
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
    .output(PageBean2GetProjectsWithFieldSchemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesProjects: t.procedure
    .input(type({ '[string]': FieldSchemeToProjectsRequestSchema }))
    .output(FieldSchemeToProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesId: t.procedure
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
    .output(GetFieldAssociationSchemeByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesId: t.procedure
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
        'description?': type('string').describe('The description value to update'),
        'name?': type('string').describe('The name value to update'),
      }),
    )
    .output(UpdateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesId: t.procedure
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
    .output(DeleteFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemesIdClone: t.procedure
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
        'description?': type('string').describe('Description of the scheme to be created'),
        name: type('string').describe('The name of the scheme to be created'),
      }),
    )
    .output(CreateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFields: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100',
        'fieldId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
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
    .output(PageBean2FieldAssociationSchemeFieldSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFieldsFieldIdParameters: t.procedure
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
        fieldId: 'string',
      }),
    )
    .output(GetFieldAssociationParametersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdProjects: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100',
        'projectId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'query?': type('string').describe(
          'Filters results to projects whose name, key or id contains the query, ignoring case.',
        ),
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
    .output(PageBean2FieldAssociationSchemeProjectSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Configuration: t.procedure.output(ConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ConfigurationTimetracking: t.procedure.output(TimeTrackingProviderSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3ConfigurationTimetracking: t.procedure
    .input(TimeTrackingProviderSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingList: t.procedure
    .output(type(TimeTrackingProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingOptions: t.procedure
    .output(TimeTrackingConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigurationTimetrackingOptions: t.procedure
    .input(TimeTrackingConfigurationSchema)
    .output(TimeTrackingConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CustomFieldOptionId: t.procedure
    .input(type({ id: 'string' }))
    .output(CustomFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Dashboard: t.procedure
    .input(
      type({
        'filter?': "'my' | 'favourite'",
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageOfDashboardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Dashboard: t.procedure
    .input(
      type({
        'extendAdminPermissions?': 'boolean',
        'description?': type('string').describe('The description of the dashboard.'),
        editPermissions: type(SharePermissionSchema)
          .array()
          .describe('The edit permissions for the dashboard.'),
        name: type('string').describe('The name of the dashboard.'),
        sharePermissions: type(SharePermissionSchema)
          .array()
          .describe('The share permissions for the dashboard.'),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardBulkEdit: t.procedure
    .input(BulkEditShareableEntityRequestSchema)
    .output(BulkEditShareableEntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardGadgets: t.procedure
    .output(AvailableDashboardGadgetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardSearch: t.procedure
    .input(
      type({
        'dashboardName?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'owner?': 'string',
        'groupname?': 'string',
        'groupId?': 'string',
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'orderBy?': type.enumerated(
          'description',
          '-description',
          '+description',
          'favorite_count',
          '-favorite_count',
          '+favorite_count',
          'id',
          '-id',
          '+id',
          'is_favorite',
          '-is_favorite',
          '+is_favorite',
          'name',
          '-name',
          '+name',
          'owner',
          '-owner',
          '+owner',
        ),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': "'active' | 'archived' | 'deleted'",
        'expand?': 'string',
      }),
    )
    .output(PageBeanDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      type({
        dashboardId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'moduleKey?': 'string[]',
        'uri?': 'string[]',
        'gadgetId?': type(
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
    .output(DashboardGadgetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      type({
        dashboardId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe(
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        ),
        'ignoreUriAndModuleKeyValidation?': type('boolean').describe(
          "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
        ),
        'moduleKey?': type('string').describe(
          "The module key of the gadget type. Can't be provided with `uri`.",
        ),
        'position?': DashboardGadgetPositionSchema.describe(
          'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
        ),
        'title?': type('string').describe('The title of the gadget.'),
        'uri?': type('string').describe(
          "The URI of the gadget type. Can't be provided with `moduleKey`.",
        ),
      }),
    )
    .output(DashboardGadgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      type({
        dashboardId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        gadgetId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe(
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        ),
        'position?': DashboardGadgetPositionSchema.describe('The position of the gadget.'),
        'title?': type('string').describe('The title of the gadget.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      type({
        dashboardId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        gadgetId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdProperties: t.procedure
    .input(type({ dashboardId: 'string', itemId: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(type({ dashboardId: 'string', itemId: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(
      type({ dashboardId: 'string', itemId: 'string', propertyKey: 'string', body: 'unknown' }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(type({ dashboardId: 'string', itemId: 'string', propertyKey: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardId: t.procedure
    .input(type({ id: 'string' }))
    .output(DashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardId: t.procedure
    .input(
      type({
        id: 'string',
        'extendAdminPermissions?': 'boolean',
        'description?': type('string').describe('The description of the dashboard.'),
        editPermissions: type(SharePermissionSchema)
          .array()
          .describe('The edit permissions for the dashboard.'),
        name: type('string').describe('The name of the dashboard.'),
        sharePermissions: type(SharePermissionSchema)
          .array()
          .describe('The share permissions for the dashboard.'),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3DashboardIdCopy: t.procedure
    .input(
      type({
        id: 'string',
        'extendAdminPermissions?': 'boolean',
        'description?': type('string').describe('The description of the dashboard.'),
        editPermissions: type(SharePermissionSchema)
          .array()
          .describe('The edit permissions for the dashboard.'),
        name: type('string').describe('The name of the dashboard.'),
        sharePermissions: type(SharePermissionSchema)
          .array()
          .describe('The share permissions for the dashboard.'),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DataPolicy: t.procedure.output(WorkspaceDataPolicySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3DataPolicyProject: t.procedure
    .input(
      type({
        'ids?': type('string').describe(
          'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
        ),
      }),
    )
    .output(ProjectDataPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Events: t.procedure.output(type(IssueEventSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3ExpressionAnalyse: t.procedure
    .input(
      type({
        'check?': "'syntax' | 'type' | 'complexity'",
        'contextVariables?': type({
          '[string]': type('string').describe(
            'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
          ),
        }).describe(
          'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        ),
        expressions: type(type('string').describe('The list of Jira expressions to analyse.'))
          .array()
          .describe('The list of Jira expressions to analyse.'),
      }),
    )
    .output(JiraExpressionsAnalysisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEval: t.procedure
    .input(
      type({
        'expand?': 'string',
        'context?': JiraExpressionEvalContextBeanSchema.describe(
          'The context in which the Jira expression is evaluated.',
        ),
        expression: type('string').describe('The Jira expression to evaluate.'),
      }),
    )
    .output(JiraExpressionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEvaluate: t.procedure
    .input(
      type({
        'expand?': 'string',
        'context?': JiraExpressionEvaluateContextBeanSchema.describe(
          'The context in which the Jira expression is evaluated.',
        ),
        expression: type('string').describe('The Jira expression to evaluate.'),
      }),
    )
    .output(JExpEvaluateJiraExpressionResultBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Field: t.procedure.output(type(FieldDetailsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Field: t.procedure
    .input(CustomFieldDefinitionJsonBeanSchema)
    .output(FieldDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldAssociation: t.procedure
    .input(FieldAssociationsRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldAssociation: t.procedure
    .input(FieldAssociationsRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearch: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': type("'custom' | 'system'").array(),
        'id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'query?': 'string',
        'orderBy?':
          "'contextsCount' | '-contextsCount' | '+contextsCount' | 'lastUsed' | '-lastUsed' | '+lastUsed' | 'name' | '-name' | '+name' | 'screensCount' | '-screensCount' | '+screensCount' | 'projectsCount' | '-projectsCount' | '+projectsCount'",
        'expand?': 'string',
        'projectIds?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearchTrashed: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'query?': 'string',
        'expand?':
          "'name' | '-name' | '+name' | 'trashDate' | '-trashDate' | '+trashDate' | 'plannedDeletionDate' | '-plannedDeletionDate' | '+plannedDeletionDate' | 'projectsCount' | '-projectsCount' | '+projectsCount'",
        'orderBy?': 'string',
      }),
    )
    .output(PageBeanFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldId: t.procedure
    .input(
      type({
        fieldId: 'string',
        'description?': type('string').describe(
          'The description of the custom field. The maximum length is 40000 characters.',
        ),
        'name?': type('string').describe(
          "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
        ),
        'searcherKey?': type(
          "'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange' | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange' | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber' | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange' | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'",
        ).describe(
          'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdAssociationProject: t.procedure
    .input(
      type({
        fieldId: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanFieldProjectAssociationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContext: t.procedure
    .input(
      type({
        fieldId: 'string',
        'isAnyIssueType?': 'boolean',
        'isGlobalContext?': 'boolean',
        'contextId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanCustomFieldContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContext: t.procedure
    .input(
      type({
        fieldId: 'string',
        'description?': type('string').describe('The description of the context.'),
        'id?': type('string').describe('The ID of the context.'),
        'issueTypeIds?': type('string[]').describe(
          'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
        ),
        name: type('string').describe('The name of the context.'),
        'projectIds?': type('string[]').describe(
          'The list of project IDs associated with the context. If the list is empty, the context is global.',
        ),
      }),
    )
    .output(CreateCustomFieldContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      type({
        fieldId: 'string',
        'contextId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanCustomFieldContextDefaultValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      type({
        fieldId: 'string',
        'defaultValues?': type(CustomFieldContextDefaultValueSchema).array(),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      type({
        fieldId: 'string',
        'contextId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'issueTypeId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanContextDefaultValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      type({
        fieldId: 'string',
        contexts: type(ContextDefaultValueUpdateSchema).array().describe('The contexts to update.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextIssuetypemapping: t.procedure
    .input(
      type({
        fieldId: 'string',
        'contextId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanIssueTypeToContextMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextMapping: t.procedure
    .input(
      type({
        fieldId: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        mappings: type(ProjectIssueTypeMappingSchema)
          .array()
          .describe('The project and issue type mappings.'),
      }),
    )
    .output(PageBeanContextForProjectAndIssueTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextProjectmapping: t.procedure
    .input(
      type({
        fieldId: 'string',
        'contextId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanCustomFieldContextProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'description?': type('string').describe(
          'The description of the custom field context. The maximum length is 255 characters.',
        ),
        'name?': type('string').describe(
          'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdIssuetype: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'isAnyIssueType?': type('boolean').describe(
          'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
        ),
        'issueTypeIds?': type(
          type(
            type('string | null').describe(
              'The issue type IDs to add. Optional when isAnyIssueType is true.',
            ),
          ).array(),
        )
          .or('null')
          .describe('The issue type IDs to add. Optional when isAnyIssueType is true.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdIssuetypeRemove: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issueTypeIds: type('string[]').describe('The list of issue type IDs.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'optionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': 'string',
        'onlyOptions?': 'boolean',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanCustomFieldContextOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'options?': type(CustomFieldOptionUpdateSchema)
          .array()
          .describe('Details of the options to update.'),
      }),
    )
    .output(CustomFieldUpdatedContextOptionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'options?': type(CustomFieldOptionCreateSchema)
          .array()
          .describe('Details of options to create.'),
      }),
    )
    .output(CustomFieldCreatedContextOptionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOptionMove: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'after?': type('string').describe(
          "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
        ),
        customFieldOptionIds: type('string[]').describe(
          'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
        ),
        'position?': type("'First' | 'Last'").describe(
          "The position the custom field options should be moved to. Required if `after` isn't provided.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionId: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        optionId: type('bigint | number.integer')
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
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssue: t.procedure
    .input(
      type({
        'replaceWith?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'jql?': 'string',
        fieldId: 'string',
        optionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        contextId: type('bigint | number.integer')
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
  putRestApi3FieldFieldIdContextContextIdProject: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        projectIds: type('string[]').describe('The IDs of projects.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdProjectRemove: t.procedure
    .input(
      type({
        fieldId: 'string',
        contextId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        projectIds: type('string[]').describe('The IDs of projects.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContexts: t.procedure
    .input(
      type({
        fieldId: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdScreens: t.procedure
    .input(
      type({
        fieldId: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string',
      }),
    )
    .output(PageBeanScreenWithTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOption: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        fieldKey: 'string',
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldKeyOption: t.procedure
    .input(
      type({
        fieldKey: 'string',
        'config?': IssueFieldOptionConfigurationSchema,
        'properties?': type({ '[string]': 'unknown' }).describe(
          'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
        ),
        value: type('string').describe("The option's name, which is displayed in Jira."),
      }),
    )
    .output(IssueFieldOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsEdit: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fieldKey: 'string',
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsSearch: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fieldKey: 'string',
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      type({
        fieldKey: 'string',
        optionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(IssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      type({
        fieldKey: 'string',
        optionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'config?': IssueFieldOptionConfigurationSchema,
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The unique identifier for the option. This is only unique within the select field's set of options.",
          ),
        'properties?': type({ '[string]': 'unknown' }).describe(
          'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
        ),
        value: type('string').describe("The option's name, which is displayed in Jira."),
      }),
    )
    .output(IssueFieldOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      type({
        fieldKey: 'string',
        optionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionIdIssue: t.procedure
    .input(
      type({
        'replaceWith?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'jql?': 'string',
        'overrideScreenSecurity?': 'boolean',
        'overrideEditableFlag?': 'boolean',
        fieldKey: 'string',
        optionId: type('bigint | number.integer')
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
  deleteRestApi3FieldId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3FieldIdRestore: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldIdTrash: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfiguration: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'isDefault?': 'boolean',
        'query?': 'string',
      }),
    )
    .output(PageBeanFieldConfigurationDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Fieldconfiguration: t.procedure
    .input(FieldConfigurationDetailsSchema)
    .output(FieldConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationId: t.procedure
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
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the field configuration.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the field configuration. Must be unique.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationId: t.procedure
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
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationIdFields: t.procedure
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
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanFieldConfigurationItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationIdFields: t.procedure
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
        fieldConfigurationItems: type(FieldConfigurationItemSchema)
          .array()
          .describe('Details of fields in a field configuration.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfigurationscheme: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanFieldConfigurationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Fieldconfigurationscheme: t.procedure
    .input(UpdateFieldConfigurationSchemeDetailsSchema)
    .output(FieldConfigurationSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeMapping: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fieldConfigurationSchemeId?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanFieldConfigurationIssueTypeItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeProject: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        projectId: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanFieldConfigurationSchemeProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeProject: t.procedure
    .input(FieldConfigurationSchemeProjectAssociationSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeId: t.procedure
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
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The description of the field configuration scheme.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the field configuration scheme. The name must be unique.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationschemeId: t.procedure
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
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeIdMapping: t.procedure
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
        mappings: type(FieldConfigurationToIssueTypeMappingSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Field configuration to issue type mappings.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldconfigurationschemeIdMappingDelete: t.procedure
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
        issueTypeIds: type('string[]').describe(
          'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Filter: t.procedure
    .input(
      type({
        'expand?': 'string',
        'overrideSharePermissions?': 'boolean',
        'approximateLastUsed?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        ),
        'description?': type('string').describe('A description of the filter.'),
        'editPermissions?': type(SharePermissionSchema)
          .array()
          .describe('The groups and projects that can edit the filter.'),
        'favourite?': type('boolean').describe('Whether the filter is selected as a favorite.'),
        'favouritedCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The count of how many users have selected this filter as a favorite, including the filter owner.',
          ),
        'id?': type('string').describe('The unique identifier for the filter.'),
        'jql?': type('string').describe(
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        ),
        name: type('string').describe('The name of the filter. Must be unique.'),
        'owner?': UserSchema.describe(
          'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
        ),
        'searchUrl?': type('string.url').describe(
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        ),
        'self?': type('string.url').describe('The URL of the filter.'),
        'sharePermissions?': type(SharePermissionSchema)
          .array()
          .describe('The groups and projects that the filter is shared with.'),
        'sharedUsers?': UserListSchema.describe(
          'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
        ),
        'subscriptions?': FilterSubscriptionsListSchema.describe(
          'A paginated list of the users that are subscribed to the filter.',
        ),
        'viewUrl?': type('string.url').describe(
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        ),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterDefaultShareScope: t.procedure.output(DefaultShareScopeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3FilterDefaultShareScope: t.procedure
    .input(DefaultShareScopeSchema)
    .output(DefaultShareScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterFavourite: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(type(FilterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterMy: t.procedure
    .input(type({ 'expand?': 'string', 'includeFavourites?': 'boolean' }))
    .output(type(FilterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterSearch: t.procedure
    .input(
      type({
        'filterName?': 'string',
        'accountId?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'owner?': 'string',
        'groupname?': 'string',
        'groupId?': 'string',
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'orderBy?': type.enumerated(
          'description',
          '-description',
          '+description',
          'favourite_count',
          '-favourite_count',
          '+favourite_count',
          'id',
          '-id',
          '+id',
          'is_favourite',
          '-is_favourite',
          '+is_favourite',
          'name',
          '-name',
          '+name',
          'owner',
          '-owner',
          '+owner',
          'is_shared',
          '-is_shared',
          '+is_shared',
        ),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string',
        'overrideSharePermissions?': 'boolean',
        'isSubstringMatch?': 'boolean',
      }),
    )
    .output(PageBeanFilterDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterId: t.procedure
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
        'expand?': 'string',
        'overrideSharePermissions?': 'boolean',
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterId: t.procedure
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
        'expand?': 'string',
        'overrideSharePermissions?': 'boolean',
        'approximateLastUsed?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        ),
        'description?': type('string').describe('A description of the filter.'),
        'editPermissions?': type(SharePermissionSchema)
          .array()
          .describe('The groups and projects that can edit the filter.'),
        'favourite?': type('boolean').describe('Whether the filter is selected as a favorite.'),
        'favouritedCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The count of how many users have selected this filter as a favorite, including the filter owner.',
          ),
        'jql?': type('string').describe(
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        ),
        name: type('string').describe('The name of the filter. Must be unique.'),
        'owner?': UserSchema.describe(
          'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
        ),
        'searchUrl?': type('string.url').describe(
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        ),
        'self?': type('string.url').describe('The URL of the filter.'),
        'sharePermissions?': type(SharePermissionSchema)
          .array()
          .describe('The groups and projects that the filter is shared with.'),
        'sharedUsers?': UserListSchema.describe(
          'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
        ),
        'subscriptions?': FilterSubscriptionsListSchema.describe(
          'A paginated list of the users that are subscribed to the filter.',
        ),
        'viewUrl?': type('string.url').describe(
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        ),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterId: t.procedure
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
  getRestApi3FilterIdColumns: t.procedure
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
    .output(type(ColumnItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdColumns: t.procedure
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
        'columns?': 'string[]',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdColumns: t.procedure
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
  putRestApi3FilterIdFavourite: t.procedure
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
        'expand?': 'string',
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdFavourite: t.procedure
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
        'expand?': 'string',
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdOwner: t.procedure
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
        accountId: type('string').describe('The account ID of the new owner.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermission: t.procedure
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
    .output(type(SharePermissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FilterIdPermission: t.procedure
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
        'accountId?': type('string').describe(
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
        ),
        'groupId?': type('string').describe(
          'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
        ),
        'groupname?': type('string').describe(
          'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
        ),
        'projectId?': type('string').describe(
          'The ID of the project to share the filter with. Set `type` to `project`.',
        ),
        'projectRoleId?': type('string').describe(
          'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
        ),
        'rights?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The rights for the share permission.',
        ),
        type: type(
          "'user' | 'project' | 'group' | 'projectRole' | 'global' | 'authenticated'",
        ).describe(
          'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
        ),
      }),
    )
    .output(type(SharePermissionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermissionPermissionId: t.procedure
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
        permissionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SharePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdPermissionPermissionId: t.procedure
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
        permissionId: type('bigint | number.integer')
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
  postRestApi3ForgePanelActionBulkAsync: t.procedure
    .input(ForgePanelProjectPinRequestSchema)
    .output(ForgePanelProjectPinAsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ForgePanelActionBulkStatus: t.procedure
    .input(ForgePanelProjectPinStatusRequestSchema)
    .output(ForgePanelProjectPinStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Group: t.procedure
    .input(type({ 'groupname?': 'string', 'groupId?': 'string', 'expand?': 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Group: t.procedure
    .input(AddGroupBeanSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Group: t.procedure
    .input(
      type({
        'groupname?': 'string',
        'groupId?': 'string',
        'swapGroup?': 'string',
        'swapGroupId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupBulk: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'groupId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'groupName?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'accessType?': 'string',
        'applicationKey?': 'string',
      }),
    )
    .output(PageBeanGroupDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupMember: t.procedure
    .input(
      type({
        'groupname?': 'string',
        'groupId?': 'string',
        'includeInactiveUsers?': 'boolean',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanUserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3GroupUser: t.procedure
    .input(
      type({
        'groupname?': 'string',
        'groupId?': 'string',
        'accountId?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
          ),
        'name?': type('string').describe(
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3GroupUser: t.procedure
    .input(
      type({
        'groupname?': 'string',
        'groupId?': 'string',
        'username?': 'string',
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupsPicker: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'query?': 'string',
        'exclude?': 'string[]',
        'excludeId?': 'string[]',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'caseInsensitive?': 'boolean',
        'userName?': 'string',
      }),
    )
    .output(FoundGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Groupuserpicker: t.procedure
    .input(
      type({
        query: 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'showAvatar?': 'boolean',
        'fieldId?': 'string',
        'projectId?': 'string[]',
        'issueTypeId?': 'string[]',
        'avatarSize?': type.enumerated(
          'xsmall',
          'xsmall@2x',
          'xsmall@3x',
          'small',
          'small@2x',
          'small@3x',
          'medium',
          'medium@2x',
          'medium@3x',
          'large',
          'large@2x',
          'large@3x',
          'xlarge',
          'xlarge@2x',
          'xlarge@3x',
          'xxlarge',
          'xxlarge@2x',
          'xxlarge@3x',
          'xxxlarge',
          'xxxlarge@2x',
          'xxxlarge@3x',
        ),
        'caseInsensitive?': 'boolean',
        'excludeConnectAddons?': 'boolean',
        'includeAiAgents?': 'boolean',
      }),
    )
    .output(FoundUsersAndGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3InstanceLicense: t.procedure.output(LicenseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3InvalidJqlsAccessLog: t.procedure
    .input(
      type({
        'userAccountId?': 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AuditPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issue: t.procedure
    .input(
      type({
        'updateHistory?': 'boolean',
        'preferFieldAssociatedErrors?': 'boolean',
        'fields?': type({ '[string]': 'unknown' }).describe(
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
        ),
        'historyMetadata?': HistoryMetadataSchema.describe('Additional issue history details.'),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe('Details of issue properties to be add or update.'),
        'transition?': IssueTransitionSchema.describe(
          'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        ),
        'update?': type({ '[string]': type(FieldUpdateOperationSchema).array() }).describe(
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
        ),
      }),
    )
    .output(CreatedIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueArchive: t.procedure
    .input(IssueArchivalSyncRequestSchema)
    .output(IssueArchivalSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueArchive: t.procedure
    .input(ArchiveIssueAsyncRequestSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueBulk: t.procedure
    .input(IssuesUpdateBeanSchema)
    .output(CreatedIssuesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueBulkfetch: t.procedure
    .input(BulkFetchIssueRequestBeanSchema)
    .output(BulkIssueResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemeta: t.procedure
    .input(
      type({
        'projectIds?': 'string[]',
        'projectKeys?': 'string[]',
        'issuetypeIds?': 'string[]',
        'issuetypeNames?': 'string[]',
        'expand?': 'string',
      }),
    )
    .output(IssueCreateMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypes: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 200',
      }),
    )
    .output(PageOfCreateMetaIssueTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeId: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        issueTypeId: 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 200',
      }),
    )
    .output(PageOfCreateMetaIssueTypeWithFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitAdfReport: t.procedure
    .input(type({ 'isReturningKeys?': 'boolean', 'fieldType?': 'string[]' }))
    .output(IssueLimitReportResponseBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitReport: t.procedure
    .input(type({ 'isReturningKeys?': 'boolean' }))
    .output(IssueLimitReportResponseBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuePicker: t.procedure
    .input(
      type({
        'query?': 'string',
        'currentJQL?': 'string',
        'currentIssueKey?': 'string',
        'currentProjectId?': 'string',
        'showSubTasks?': 'boolean',
        'showSubTaskParent?': 'boolean',
      }),
    )
    .output(IssuePickerSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueProperties: t.procedure.input(IssueEntityPropertiesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3IssuePropertiesMulti: t.procedure
    .input(MultiIssueEntityPropertiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      type({
        propertyKey: 'string',
        'expression?': type('string').describe(
          'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
        ),
        'filter?': IssueFilterForBulkPropertySetSchema.describe('The bulk operation filter.'),
        'value?': type('unknown').describe(
          'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      type({
        propertyKey: 'string',
        'currentValue?': type('unknown').describe(
          'The value of properties to perform the bulk operation on.',
        ),
        'entityIds?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('List of issues to perform the bulk delete operation on.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueUnarchive: t.procedure
    .input(IssueArchivalSyncRequestSchema)
    .output(IssueArchivalSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueWatching: t.procedure
    .input(IssueListSchema)
    .output(BulkIssueIsWatchingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'fields?': 'string[]',
        'fieldsByKeys?': 'boolean',
        'expand?': 'string',
        'properties?': 'string[]',
        'updateHistory?': 'boolean',
        'failFast?': 'boolean',
      }),
    )
    .output(IssueBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'notifyUsers?': 'boolean',
        'overrideScreenSecurity?': 'boolean',
        'overrideEditableFlag?': 'boolean',
        'returnIssue?': 'boolean',
        'expand?': 'string',
        'fields?': type({ '[string]': 'unknown' }).describe(
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
        ),
        'historyMetadata?': HistoryMetadataSchema.describe('Additional issue history details.'),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe('Details of issue properties to be add or update.'),
        'transition?': IssueTransitionSchema.describe(
          'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        ),
        'update?': type({ '[string]': type(FieldUpdateOperationSchema).array() }).describe(
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKey: t.procedure
    .input(type({ issueIdOrKey: 'string', 'deleteSubtasks?': "'true' | 'false'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyAssignee: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'accountId?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
          ),
        'accountType?': type("'atlassian' | 'app' | 'customer' | 'unknown'").describe(
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        ),
        'active?': type('boolean').describe('Whether the user is active.'),
        'appType?': type('string').describe(
          "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
        ),
        'applicationRoles?': SimpleListWrapperApplicationRoleSchema.describe(
          'The application roles the user is assigned to.',
        ),
        'avatarUrls?': AvatarUrlsBeanSchema.describe('The avatars of the user.'),
        'displayName?': type('string').describe(
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
        ),
        'emailAddress?': type('string').describe(
          'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
        ),
        'expand?': type('string').describe(
          'Expand options that include additional user details in the response.',
        ),
        'groups?': SimpleListWrapperGroupNameSchema.describe(
          'The groups that the user belongs to.',
        ),
        'guest?': type('boolean').describe('Whether the user is a guest.'),
        'key?': type('string').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        'locale?': type('string').describe(
          'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
        ),
        'name?': type('string').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
        'self?': type('string.url').describe('The URL of the user.'),
        'timeZone?': type('string').describe(
          "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyAttachments: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .output(type(AttachmentSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyChangelog: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanChangelogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyChangelogList: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        changelogIds: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The list of changelog IDs.'),
      }),
    )
    .output(PageOfChangelogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orderBy?': "'created' | '-created' | '+created'",
        'expand?': 'string',
      }),
    )
    .output(PageOfCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'expand?': 'string',
        'author?': UserDetailsSchema.describe('The ID of the user who created the comment.'),
        'body?': type('unknown').describe(
          'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which the comment was created.'),
        'id?': type('string').describe('The ID of the comment.'),
        'jsdAuthorCanSeeRequest?': type('boolean').describe(
          'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
        ),
        'jsdPublic?': type('boolean').describe(
          "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
        ),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe('A list of comment properties. Optional on create and update.'),
        'renderedBody?': type('string').describe('The rendered version of the comment.'),
        'self?': type('string').describe('The URL of the comment.'),
        'updateAuthor?': UserDetailsSchema.describe(
          'The ID of the user who updated the comment last.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which the comment was updated last.'),
        'visibility?': VisibilitySchema.describe(
          'The group or role to which this comment is visible. Optional on create and update.',
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(type({ issueIdOrKey: 'string', id: 'string', 'expand?': 'string' }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        id: 'string',
        'notifyUsers?': 'boolean',
        'overrideEditableFlag?': 'boolean',
        'expand?': 'string',
        'author?': UserDetailsSchema.describe('The ID of the user who created the comment.'),
        'body?': type('unknown').describe(
          'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which the comment was created.'),
        'jsdAuthorCanSeeRequest?': type('boolean').describe(
          'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
        ),
        'jsdPublic?': type('boolean').describe(
          "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
        ),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe('A list of comment properties. Optional on create and update.'),
        'renderedBody?': type('string').describe('The rendered version of the comment.'),
        'self?': type('string').describe('The URL of the comment.'),
        'updateAuthor?': UserDetailsSchema.describe(
          'The ID of the user who updated the comment last.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which the comment was updated last.'),
        'visibility?': VisibilitySchema.describe(
          'The group or role to which this comment is visible. Optional on create and update.',
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(type({ issueIdOrKey: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyEditmeta: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'overrideScreenSecurity?': 'boolean',
        'overrideEditableFlag?': 'boolean',
      }),
    )
    .output(IssueUpdateMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyNotify: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'htmlBody?': type('string').describe(
          'The HTML body of the email notification for the issue.',
        ),
        'restrict?': NotificationRecipientsRestrictionsSchema.describe(
          'Restricts the notifications to users with the specified permissions.',
        ),
        'subject?': type('string').describe(
          'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
        ),
        'textBody?': type('string').describe(
          'The plain text body of the email notification for the issue.',
        ),
        'to?': NotificationRecipientsSchema.describe(
          'The recipients of the email notification for the issue.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyProperties: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(type({ issueIdOrKey: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(type({ issueIdOrKey: 'string', propertyKey: 'string', body: 'unknown' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(type({ issueIdOrKey: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(type({ issueIdOrKey: 'string', 'globalId?': 'string' }))
    .output(type(type(RemoteIssueLinkSchema).array()).or(RemoteIssueLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'application?': ApplicationSchema.describe(
          'Details of the remote application the linked item is in. For example, trello.',
        ),
        'globalId?': type('string').describe(
          "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
        ),
        object: RemoteObjectSchema.describe('Details of the item linked to.'),
        'relationship?': type('string').describe(
          'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
        ),
      }),
    )
    .output(RemoteIssueLinkIdentifiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(type({ issueIdOrKey: 'string', globalId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(type({ issueIdOrKey: 'string', linkId: 'string' }))
    .output(RemoteIssueLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        linkId: 'string',
        'application?': ApplicationSchema.describe(
          'Details of the remote application the linked item is in. For example, trello.',
        ),
        'globalId?': type('string').describe(
          "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
        ),
        object: RemoteObjectSchema.describe('Details of the item linked to.'),
        'relationship?': type('string').describe(
          'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(type({ issueIdOrKey: 'string', linkId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'expand?': 'string',
        'transitionId?': 'string',
        'skipRemoteOnlyCondition?': 'boolean',
        'includeUnavailableTransitions?': 'boolean',
        'sortByOpsBarAndStatus?': 'boolean',
      }),
    )
    .output(TransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'preferFieldAssociatedErrors?': 'boolean',
        'fields?': type({ '[string]': 'unknown' }).describe(
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
        ),
        'historyMetadata?': HistoryMetadataSchema.describe('Additional issue history details.'),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe('Details of issue properties to be add or update.'),
        'transition?': IssueTransitionSchema.describe(
          'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        ),
        'update?': type({ '[string]': type(FieldUpdateOperationSchema).array() }).describe(
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .output(VotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .output(WatchersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(type({ issueIdOrKey: 'string', body: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'username?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startedAfter?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startedBefore?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
      }),
    )
    .output(PageOfWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'notifyUsers?': 'boolean',
        'adjustEstimate?': "'new' | 'leave' | 'manual' | 'auto'",
        'newEstimate?': 'string',
        'reduceBy?': 'string',
        'expand?': 'string',
        'overrideEditableFlag?': 'boolean',
        'author?': UserDetailsSchema.describe('Details of the user who created the worklog.'),
        'comment?': type('unknown').describe(
          'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The datetime on which the worklog was created.'),
        'id?': type('string').describe('The ID of the worklog record.'),
        'issueId?': type('string').describe('The ID of the issue this worklog is for.'),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe(
            'Details of properties for the worklog. Optional when creating or updating a worklog.',
          ),
        'self?': type('string.url').describe('The URL of the worklog item.'),
        'started?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
        ),
        'timeSpent?': type('string').describe(
          "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
        ),
        'timeSpentSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
          ),
        'updateAuthor?': UserDetailsSchema.describe(
          'Details of the user who last updated the worklog.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The datetime on which the worklog was last updated.'),
        'visibility?': VisibilitySchema.describe(
          'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
        ),
      }),
    )
    .output(WorklogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'adjustEstimate?': "'leave' | 'auto'",
        'overrideEditableFlag?': 'boolean',
        ids: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('A list of worklog IDs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklogMove: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'adjustEstimate?': "'leave' | 'auto'",
        'overrideEditableFlag?': 'boolean',
        'ids?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('A list of worklog IDs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(type({ issueIdOrKey: 'string', id: 'string', 'expand?': 'string' }))
    .output(WorklogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        id: 'string',
        'notifyUsers?': 'boolean',
        'adjustEstimate?': "'new' | 'leave' | 'manual' | 'auto'",
        'newEstimate?': 'string',
        'expand?': 'string',
        'overrideEditableFlag?': 'boolean',
        'author?': UserDetailsSchema.describe('Details of the user who created the worklog.'),
        'comment?': type('unknown').describe(
          'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The datetime on which the worklog was created.'),
        'issueId?': type('string').describe('The ID of the issue this worklog is for.'),
        'properties?': type(EntityPropertySchema)
          .array()
          .describe(
            'Details of properties for the worklog. Optional when creating or updating a worklog.',
          ),
        'self?': type('string.url').describe('The URL of the worklog item.'),
        'started?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
        ),
        'timeSpent?': type('string').describe(
          "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
        ),
        'timeSpentSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
          ),
        'updateAuthor?': UserDetailsSchema.describe(
          'Details of the user who last updated the worklog.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The datetime on which the worklog was last updated.'),
        'visibility?': VisibilitySchema.describe(
          'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
        ),
      }),
    )
    .output(WorklogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        id: 'string',
        'notifyUsers?': 'boolean',
        'adjustEstimate?': "'new' | 'leave' | 'manual' | 'auto'",
        'newEstimate?': 'string',
        'increaseBy?': 'string',
        'overrideEditableFlag?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdProperties: t.procedure
    .input(type({ issueIdOrKey: 'string', worklogId: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(type({ issueIdOrKey: 'string', worklogId: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(
      type({ issueIdOrKey: 'string', worklogId: 'string', propertyKey: 'string', body: 'unknown' }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(type({ issueIdOrKey: 'string', worklogId: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueLink: t.procedure
    .input(LinkIssueRequestJsonBeanSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkLinkId: t.procedure
    .input(type({ linkId: 'string' }))
    .output(IssueLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkLinkId: t.procedure.input(type({ linkId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3IssueLinkType: t.procedure.output(IssueLinkTypesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3IssueLinkType: t.procedure
    .input(IssueLinkTypeSchema)
    .output(IssueLinkTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(type({ issueLinkTypeId: 'string' }))
    .output(IssueLinkTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(
      type({
        issueLinkTypeId: 'string',
        'id?': type('string').describe(
          "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
        ),
        'inward?': type('string').describe(
          'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
        ),
        'name?': type('string').describe(
          "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
        ),
        'outward?': type('string').describe(
          'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
        ),
        'self?': type('string.url').describe('The URL of the issue link type. Read only.'),
      }),
    )
    .output(IssueLinkTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(type({ issueLinkTypeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesArchiveExport: t.procedure
    .input(ArchivedIssuesFilterRequestSchema)
    .output(ExportArchivedIssuesTaskProgressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuesecurityschemes: t.procedure.output(SecuritySchemesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Issuesecurityschemes: t.procedure
    .input(CreateIssueSecuritySchemeDetailsSchema)
    .output(SecuritySchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevel: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'schemeId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'onlyDefault?': 'boolean',
      }),
    )
    .output(PageBeanSecurityLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesLevelDefault: t.procedure
    .input(SetDefaultLevelsRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevelMember: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'schemeId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'levelId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'expand?': 'string',
      }),
    )
    .output(PageBeanSecurityLevelMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesProject: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'issueSecuritySchemeId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'projectId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(PageBeanIssueSecuritySchemeToProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesProject: t.procedure
    .input(AssociateSecuritySchemeWithProjectDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesSearch: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'projectId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(PageBeanSecuritySchemeWithProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesId: t.procedure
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
    .output(SecuritySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesId: t.procedure
    .input(
      type({
        id: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the security scheme scheme.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The name of the security scheme scheme. Must be unique.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembers: t.procedure
    .input(
      type({
        issueSecuritySchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'issueSecurityLevelId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'expand?': 'string',
      }),
    )
    .output(PageBeanIssueSecurityLevelMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeId: t.procedure
    .input(type({ schemeId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevel: t.procedure
    .input(
      type({
        schemeId: 'string',
        'levels?': type(SecuritySchemeLevelBeanSchema)
          .array()
          .describe('The list of scheme levels which should be added to the security scheme.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      type({
        schemeId: 'string',
        levelId: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the issue security scheme level.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The name of the issue security scheme level. Must be unique.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(type({ schemeId: 'string', levelId: 'string', 'replaceWith?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMember: t.procedure
    .input(
      type({
        schemeId: 'string',
        levelId: 'string',
        'members?': type(SecuritySchemeLevelMemberBeanSchema)
          .array()
          .describe(
            'The list of level members which should be added to the issue security scheme level.',
          ),
        securitySchemeLevelMembers: 'unknown',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberId: t.procedure
    .input(type({ schemeId: 'string', levelId: 'string', memberId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetype: t.procedure.output(type(IssueTypeDetailsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Issuetype: t.procedure
    .input(IssueTypeCreateBeanSchema)
    .output(IssueTypeDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeProject: t.procedure
    .input(
      type({
        projectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(IssueTypeDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeId: t.procedure
    .input(type({ id: 'string' }))
    .output(IssueTypeDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeId: t.procedure
    .input(
      type({
        id: 'string',
        'avatarId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
          ),
        'description?': type('string').describe('The description of the issue type.'),
        'name?': type('string').describe(
          'The unique name for the issue type. The maximum length is 60 characters.',
        ),
      }),
    )
    .output(IssueTypeDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeId: t.procedure
    .input(type({ id: 'string', 'alternativeIssueTypeId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIdAlternatives: t.procedure
    .input(type({ id: 'string' }))
    .output(type(IssueTypeDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypeIdAvatar2: t.procedure
    .input(
      type({
        id: 'string',
        'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdProperties: t.procedure
    .input(type({ issueTypeId: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(type({ issueTypeId: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(type({ issueTypeId: 'string', propertyKey: 'string', body: 'unknown' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(type({ issueTypeId: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescheme: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
        'expand?': 'string',
        'queryString?': 'string',
      }),
    )
    .output(PageBeanIssueTypeSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetypescheme: t.procedure
    .input(IssueTypeSchemeDetailsSchema)
    .output(IssueTypeSchemeIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeMapping: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'issueTypeSchemeId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanIssueTypeSchemeMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeProject: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        projectId: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanIssueTypeSchemeProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeProject: t.procedure
    .input(IssueTypeSchemeProjectAssociationSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      type({
        issueTypeSchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'defaultIssueTypeId?': type('string').describe(
          'The ID of the default issue type of the issue type scheme.',
        ),
        'description?': type('string').describe(
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        ),
        'name?': type('string').describe(
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      type({
        issueTypeSchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetype: t.procedure
    .input(
      type({
        issueTypeSchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issueTypeIds: type('string[]').describe('The list of issue type IDs.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMove: t.procedure
    .input(
      type({
        issueTypeSchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'after?': type('string').describe(
          "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
        ),
        issueTypeIds: type('string[]').describe(
          'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
        ),
        'position?': type("'First' | 'Last'").describe(
          "The position the issue types should be moved to. Required if `after` isn't provided.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeId: t.procedure
    .input(
      type({
        issueTypeSchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issueTypeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescreenscheme: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'queryString?': 'string',
        'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
        'expand?': 'string',
      }),
    )
    .output(PageBeanIssueTypeScreenSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetypescreenscheme: t.procedure
    .input(IssueTypeScreenSchemeDetailsSchema)
    .output(IssueTypeScreenSchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeMapping: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'issueTypeScreenSchemeId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemeItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeProject: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        projectId: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemesProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeProject: t.procedure
    .input(IssueTypeScreenSchemeProjectAssociationSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(
      type({
        issueTypeScreenSchemeId: 'string',
        'description?': type('string').describe(
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        ),
        'name?': type('string').describe(
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(type({ issueTypeScreenSchemeId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMapping: t.procedure
    .input(
      type({
        issueTypeScreenSchemeId: 'string',
        issueTypeMappings: type(IssueTypeScreenSchemeMappingSchema)
          .array()
          .describe(
            'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefault: t.procedure
    .input(
      type({
        issueTypeScreenSchemeId: 'string',
        screenSchemeId: type('string').describe('The ID of the screen scheme.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemove: t.procedure
    .input(
      type({
        issueTypeScreenSchemeId: 'string',
        issueTypeIds: type('string[]').describe('The list of issue type IDs.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProject: t.procedure
    .input(
      type({
        issueTypeScreenSchemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
      }),
    )
    .output(PageBeanProjectDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlAutocompletedata: t.procedure.output(JQLReferenceDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3JqlAutocompletedata: t.procedure
    .input(SearchAutoCompleteFilterSchema)
    .output(JQLReferenceDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlAutocompletedataSuggestions: t.procedure
    .input(
      type({
        'fieldName?': 'string',
        'fieldValue?': 'string',
        'predicateName?': 'string',
        'predicateValue?': 'string',
        'maxResults?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
        ),
      }),
    )
    .output(AutoCompleteSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlFunctionComputation: t.procedure
    .input(
      type({
        'functionKey?': 'string[]',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orderBy?': 'string',
      }),
    )
    .output(PageBean2JqlFunctionPrecomputationBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputation: t.procedure
    .input(
      type({
        'skipNotFoundPrecomputations?': 'boolean',
        'values?': type(JqlFunctionPrecomputationUpdateBeanSchema).array(),
      }),
    )
    .output(JqlFunctionPrecomputationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputationSearch: t.procedure
    .input(type({ 'orderBy?': 'string', 'precomputationIDs?': 'string[]' }))
    .output(JqlFunctionPrecomputationGetByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlMatch: t.procedure
    .input(IssuesAndJQLQueriesSchema)
    .output(IssueMatchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlParse: t.procedure
    .input(
      type({
        validation: "'strict' | 'warn' | 'none'",
        queries: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('A list of queries to parse.'),
      }),
    )
    .output(ParsedJqlQueriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlPdcleaner: t.procedure
    .input(JQLPersonalDataMigrationRequestSchema)
    .output(ConvertedJQLQueriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlSanitize: t.procedure
    .input(JqlQueriesToSanitizeSchema)
    .output(SanitizedJqlQueriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Label: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'scope?': 'string',
      }),
    )
    .output(PageBeanStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3LicenseApproximateLicenseCount: t.procedure.output(LicenseMetricSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3LicenseApproximateLicenseCountProductApplicationKey: t.procedure
    .input(
      type({
        applicationKey:
          "'jira-core' | 'jira-product-discovery' | 'jira-software' | 'jira-servicedesk'",
      }),
    )
    .output(LicenseMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypermissions: t.procedure
    .input(
      type({
        'projectKey?': 'string',
        'projectId?': 'string',
        'issueKey?': 'string',
        'issueId?': 'string',
        'permissions?': 'string',
        'projectUuid?': 'string',
        'projectConfigurationUuid?': 'string',
        'commentId?': 'string',
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypreferences: t.procedure
    .input(type({ key: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Mypreferences: t.procedure
    .input(type({ key: 'string', body: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Mypreferences: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3MypreferencesLocale: t.procedure.output(LocaleSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3MypreferencesLocale: t.procedure
    .input(LocaleSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Myself: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Notificationscheme: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'projectId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'onlyDefault?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(PageBeanNotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Notificationscheme: t.procedure
    .input(CreateNotificationSchemeDetailsSchema)
    .output(NotificationSchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeProject: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'notificationSchemeId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'projectId?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeId: t.procedure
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
        'expand?': 'string',
      }),
    )
    .output(NotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeId: t.procedure
    .input(
      type({
        id: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe('The description of the notification scheme.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the notification scheme. Must be unique.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeIdNotification: t.procedure
    .input(
      type({
        id: 'string',
        notificationSchemeEvents: type(NotificationSchemeEventDetailsSchema)
          .array()
          .describe('The list of notifications which should be added to the notification scheme.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeId: t.procedure
    .input(type({ notificationSchemeId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationId: t.procedure
    .input(type({ notificationSchemeId: 'string', notificationId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Permissions: t.procedure.output(PermissionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3PermissionsCheck: t.procedure
    .input(BulkPermissionsRequestBeanSchema)
    .output(BulkPermissionGrantsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionsProject: t.procedure
    .input(PermissionsKeysBeanSchema)
    .output(PermittedProjectsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Permissionscheme: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(PermissionSchemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Permissionscheme: t.procedure
    .input(
      type({
        'expand?': 'string',
        'description?': type('string').describe('A description for the permission scheme.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the permission scheme.'),
        name: type('string').describe('The name of the permission scheme. Must be unique.'),
        'permissions?': type(PermissionGrantSchema)
          .array()
          .describe(
            'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
          ),
        'scope?': ScopeSchema.describe('The scope of the permission scheme.'),
        'self?': type('string.url').describe('The URL of the permission scheme.'),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
      }),
    )
    .output(PermissionSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
        'description?': type('string').describe('A description for the permission scheme.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the permission scheme.'),
        name: type('string').describe('The name of the permission scheme. Must be unique.'),
        'permissions?': type(PermissionGrantSchema)
          .array()
          .describe(
            'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
          ),
        'scope?': ScopeSchema.describe('The scope of the permission scheme.'),
        'self?': type('string.url').describe('The URL of the permission scheme.'),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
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
  getRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
      }),
    )
    .output(PermissionGrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
        'holder?': PermissionHolderSchema.describe(
          'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the permission granted details.'),
        'permission?': type('string').describe(
          'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
        ),
        'self?': type('string.url').describe('The URL of the permission granted details.'),
      }),
    )
    .output(PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        permissionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
      }),
    )
    .output(PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        permissionId: type('bigint | number.integer')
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
  getRestApi3PlansPlan: t.procedure
    .input(
      type({
        'includeTrashed?': 'boolean',
        'includeArchived?': 'boolean',
        'cursor?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageWithCursorGetPlanResponseForPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlan: t.procedure
    .input(
      type({
        'useGroupId?': 'boolean',
        'crossProjectReleases?': type(CreateCrossProjectReleaseRequestSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The cross-project releases to include in the plan.'),
        'customFields?': type(CreateCustomFieldRequestSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The custom fields for the plan.'),
        'exclusionRules?': CreateExclusionRulesRequestSchema.describe(
          'The exclusion rules for the plan.',
        ),
        issueSources: type(CreateIssueSourceRequestSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The issue sources to include in the plan.'),
        'leadAccountId?': type('string').describe('The account ID of the plan lead.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The plan name.'),
        'permissions?': type(CreatePermissionRequestSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The permissions for the plan.'),
        scheduling: CreateSchedulingRequestSchema.describe('The scheduling settings for the plan.'),
      }),
    )
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'useGroupId?': 'boolean',
      }),
    )
    .output(GetPlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'useGroupId?': 'boolean',
        body: type({}),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdArchive: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdDuplicate: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').describe('The plan name.'),
      }),
    )
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeam: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'cursor?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageWithCursorGetTeamResponseForPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamAtlassian: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'capacity?': type('number').describe('The capacity for the Atlassian team.'),
        id: type('string').describe('The Atlassian team ID.'),
        'issueSourceId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the issue source for the Atlassian team.'),
        planningStyle: type("'Scrum' | 'Kanban'").describe(
          'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
        ),
        'sprintLength?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The sprint length for the Atlassian team.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        atlassianTeamId: 'string',
      }),
    )
    .output(GetAtlassianTeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        atlassianTeamId: 'string',
        body: type({}),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        atlassianTeamId: 'string',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamPlanonly: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'capacity?': type('number').describe('The capacity for the plan-only team.'),
        'issueSourceId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the issue source for the plan-only team.'),
        'memberAccountIds?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The account IDs of the plan-only team members.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The plan-only team name.'),
        planningStyle: type("'Scrum' | 'Kanban'").describe(
          'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
        ),
        'sprintLength?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The sprint length for the plan-only team.'),
      }),
    )
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        planOnlyTeamId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetPlanOnlyTeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        planOnlyTeamId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type({}),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        planOnlyTeamId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTrash: t.procedure
    .input(
      type({
        planId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Policies: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
      }),
    )
    .output(PolicySummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKey: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type(StatePolicyDocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PoliciesProjectProjectIdOrKeyPolicies: t.procedure
    .input(type({ projectIdOrKey: 'string', 'policyIds?': 'string[]' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKeyRules: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'ruleTypeIds?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(type(StatePolicyRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesProjectProjectIdOrKeyValidate: t.procedure
    .input(type({ projectIdOrKey: 'string', 'policyIds?': 'string[]' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdApply: t.procedure
    .input(
      type({
        policyId: 'string',
        'projectIds?': type(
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
    .output(BulkPolicyOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdRemove: t.procedure
    .input(
      type({
        policyId: 'string',
        'projectIds?': type(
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
    .output(BulkPolicyOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Priority: t.procedure.output(type(PrioritySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Priority: t.procedure
    .input(CreatePriorityDetailsSchema)
    .output(PriorityIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityDefault: t.procedure
    .input(SetDefaultPriorityRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityMove: t.procedure
    .input(ReorderIssuePrioritiesSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PrioritySearch: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'id?': 'string[]',
        'projectId?': 'string[]',
        'priorityName?': 'string',
        'onlyDefault?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(PageBeanPrioritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityId: t.procedure
    .input(type({ id: 'string' }))
    .output(PrioritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityId: t.procedure
    .input(
      type({
        id: 'string',
        'avatarId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
          ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The description of the priority.'),
        'iconUrl?': type(
          type.enumerated(
            '/images/icons/priorities/blocker.png',
            '/images/icons/priorities/critical.png',
            '/images/icons/priorities/high.png',
            '/images/icons/priorities/highest.png',
            '/images/icons/priorities/low.png',
            '/images/icons/priorities/lowest.png',
            '/images/icons/priorities/major.png',
            '/images/icons/priorities/medium.png',
            '/images/icons/priorities/minor.png',
            '/images/icons/priorities/trivial.png',
            '/images/icons/priorities/blocker_new.png',
            '/images/icons/priorities/critical_new.png',
            '/images/icons/priorities/high_new.png',
            '/images/icons/priorities/highest_new.png',
            '/images/icons/priorities/low_new.png',
            '/images/icons/priorities/lowest_new.png',
            '/images/icons/priorities/major_new.png',
            '/images/icons/priorities/medium_new.png',
            '/images/icons/priorities/minor_new.png',
            '/images/icons/priorities/trivial_new.png',
          ),
        )
          .or('null')
          .describe(
            'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
          ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
          ),
        )
          .or('null')
          .describe('The name of the priority. Must be unique.'),
        'statusColor?': type('string | null').describe(
          'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Priorityscheme: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'priorityId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'schemeId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'schemeName?': 'string',
        'onlyDefault?': 'boolean',
        'orderBy?': "'name' | '+name' | '-name'",
        'expand?': 'string',
      }),
    )
    .output(PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Priorityscheme: t.procedure
    .input(CreatePrioritySchemeDetailsSchema)
    .output(PrioritySchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PriorityschemeMappings: t.procedure
    .input(SuggestedMappingsRequestBeanSchema)
    .output(PageBeanPriorityWithSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemePrioritiesAvailable: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'query?': 'string',
        schemeId: 'string',
        'exclude?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'defaultPriorityId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The default priority of the scheme.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe('The description of the priority scheme.'),
        'mappings?': PriorityMappingSchema.describe(
          "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the priority scheme, issues that are using those priorities must be migrated to new priorities used by the priority scheme.\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities within the **Default Priority Scheme** that are not used by the priority scheme. This can occur when the **Default Priority Scheme** does not use all the priorities within the current scheme.\n    \n     *  An `out` mapping must be provided for each of these priorities.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the priority scheme. Must be unique.'),
        'priorities?': UpdatePrioritiesInSchemeRequestBeanSchema.describe(
          'The priorities in the scheme.',
        ),
        'projects?': UpdateProjectsInSchemeRequestBeanSchema.describe(
          'The projects in the scheme.',
        ),
      }),
    )
    .output(UpdatePrioritySchemeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      type({
        schemeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdPriorities: t.procedure
    .input(type({ 'startAt?': 'string', 'maxResults?': 'string', schemeId: 'string' }))
    .output(PageBeanPriorityWithSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdProjects: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'projectId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        schemeId: 'string',
        'query?': 'string',
      }),
    )
    .output(PageBeanProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Project: t.procedure
    .input(
      type({
        'expand?': 'string',
        'recent?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
      }),
    )
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Project: t.procedure
    .input(CreateProjectDetailsSchema)
    .output(ProjectIdentifiersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectTemplate: t.procedure
    .input(ProjectCustomTemplateCreateRequestDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectTemplateEditTemplate: t.procedure
    .input(EditTemplateRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTemplateLiveTemplate: t.procedure
    .input(type({ 'projectId?': 'string', 'templateKey?': 'string' }))
    .output(ProjectTemplateModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectTemplateRemoveTemplate: t.procedure
    .input(type({ templateKey: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectTemplateSaveTemplate: t.procedure
    .input(SaveTemplateRequestSchema)
    .output(SaveTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectRecent: t.procedure
    .input(type({ 'expand?': 'string', 'properties?': type(StringListSchema).array() }))
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectSearch: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 100',
        'orderBy?': type.enumerated(
          'category',
          '-category',
          '+category',
          'key',
          '-key',
          '+key',
          'name',
          '-name',
          '+name',
          'owner',
          '-owner',
          '+owner',
          'issueCount',
          '-issueCount',
          '+issueCount',
          'lastIssueUpdatedDate',
          '-lastIssueUpdatedDate',
          '+lastIssueUpdatedDate',
          'archivedDate',
          '+archivedDate',
          '-archivedDate',
          'deletedDate',
          '+deletedDate',
          '-deletedDate',
        ),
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'keys?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'query?': 'string',
        'typeKey?': 'string',
        'categoryId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'action?': "'view' | 'browse' | 'edit' | 'create'",
        'expand?': 'string',
        'status?': type("'live' | 'archived' | 'deleted'").array(),
        'properties?': type(StringListSchema).array(),
        'propertyQuery?': 'string',
        'nullsLast?': type('boolean').describe(
          'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
        ),
      }),
    )
    .output(PageBeanProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectType: t.procedure.output(type(ProjectTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ProjectTypeAccessible: t.procedure
    .output(type(ProjectTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeProjectTypeKey: t.procedure
    .input(
      type({ projectTypeKey: "'software' | 'service_desk' | 'business' | 'product_discovery'" }),
    )
    .output(ProjectTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeProjectTypeKeyAccessible: t.procedure
    .input(
      type({ projectTypeKey: "'software' | 'service_desk' | 'business' | 'product_discovery'" }),
    )
    .output(ProjectTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKey: t.procedure
    .input(type({ projectIdOrKey: 'string', 'expand?': 'string', 'properties?': 'string[]' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'expand?': 'string',
        'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
          'The default assignee when creating issues for this project.',
        ),
        'avatarId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe("An integer value for the project's avatar."),
        'categoryId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
          ),
        'description?': type('string').describe('A brief description of the project.'),
        'issueSecurityScheme?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
          ),
        'key?': type('string').describe(
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
        ),
        'lead?': type('string').describe(
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
        ),
        'leadAccountId?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The account ID of the project lead. Cannot be provided with `lead`.'),
        'name?': type('string').describe('The name of the project.'),
        'notificationScheme?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
          ),
        'permissionScheme?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
          ),
        'releasedProjectKeys?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
          ),
        'url?': type('string').describe(
          'A link to information about this project, such as project documentation',
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKey: t.procedure
    .input(type({ projectIdOrKey: 'string', 'enableUndo?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyArchive: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyAvatar: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'fileName?': type('string').describe(
          'The file name of the avatar icon. Returned for system avatars.',
        ),
        id: type('string').describe('The ID of the avatar.'),
        'isDeletable?': type('boolean').describe('Whether the avatar can be deleted.'),
        'isSelected?': type('boolean').describe(
          "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
        ),
        'isSystemAvatar?': type('boolean').describe('Whether the avatar is a system avatar.'),
        'owner?': type('string').describe(
          'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
        ),
        'urls?': type({ '[string]': 'string.url' }).describe('The list of avatar icon URLs.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyAvatarId: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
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
  postRestApi3ProjectProjectIdOrKeyAvatar2: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyAvatars: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(ProjectAvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationConfig: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        id: type('string').describe('The ID of the project classification.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponent: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orderBy?':
          "'description' | '-description' | '+description' | 'issueCount' | '-issueCount' | '+issueCount' | 'lead' | '-lead' | '+lead' | 'name' | '-name' | '+name'",
        'componentSource?': "'jira' | 'compass' | 'auto'",
        'query?': 'string',
      }),
    )
    .output(PageBeanComponentWithIssueCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponents: t.procedure
    .input(type({ projectIdOrKey: 'string', 'componentSource?': "'jira' | 'compass' | 'auto'" }))
    .output(type(ProjectComponentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyDelete: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyFeatures: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(ContainerForProjectFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKey: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        featureKey: 'string',
        'state?': type("'ENABLED' | 'DISABLED' | 'COMING_SOON'").describe('The feature state.'),
      }),
    )
    .output(ContainerForProjectFeaturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyProperties: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(type({ projectIdOrKey: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(type({ projectIdOrKey: 'string', propertyKey: 'string', body: 'unknown' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(type({ projectIdOrKey: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRestore: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRole: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type({ '[string]': 'string.url' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'excludeInactiveUsers?': 'boolean',
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'categorisedActors?': type({ '[string]': 'string[]' }).describe(
          'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'group?': type('string[]').describe(
          "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
        ),
        'groupId?': type('string[]').describe(
          'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
        ),
        'user?': type('string[]').describe('The user account ID of the user to add.'),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user?': 'string',
        'group?': 'string',
        'groupId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoledetails: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'currentMember?': 'boolean',
        'excludeConnectAddons?': 'boolean',
        'excludeOtherServiceRoles?': 'boolean',
      }),
    )
    .output(type(ProjectRoleDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyStatuses: t.procedure
    .input(type({ projectIdOrKey: 'string' }))
    .output(type(IssueTypeWithStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersion: t.procedure
    .input(
      type({
        projectIdOrKey: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'orderBy?':
          "'description' | '-description' | '+description' | 'name' | '-name' | '+name' | 'releaseDate' | '-releaseDate' | '+releaseDate' | 'sequence' | '-sequence' | '+sequence' | 'startDate' | '-startDate' | '+startDate'",
        'query?': 'string',
        'status?': 'string',
        'expand?': 'string',
      }),
    )
    .output(PageBeanVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersions: t.procedure
    .input(type({ projectIdOrKey: 'string', 'expand?': 'string' }))
    .output(type(VersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      type({
        projectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectEmailAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      type({
        projectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'emailAddress?': type('string').describe('The email address.'),
        'emailAddressStatus?': type('string[]').describe(
          'When using a custom domain, the status of the email address.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdHierarchy: t.procedure
    .input(
      type({
        projectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectIssueTypeHierarchySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelscheme: t.procedure
    .input(type({ projectKeyOrId: 'string' }))
    .output(SecuritySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdNotificationscheme: t.procedure
    .input(type({ projectKeyOrId: 'string', 'expand?': 'string' }))
    .output(NotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(type({ projectKeyOrId: 'string', 'expand?': 'string' }))
    .output(PermissionSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(
      type({
        projectKeyOrId: 'string',
        'expand?': 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
          ),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdSecuritylevel: t.procedure
    .input(type({ projectKeyOrId: 'string' }))
    .output(ProjectIssueSecurityLevelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategory: t.procedure.output(type(ProjectCategorySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3ProjectCategory: t.procedure
    .input(ProjectCategorySchema)
    .output(ProjectCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategoryId: t.procedure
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
    .output(ProjectCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectCategoryId: t.procedure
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
        'description?': type('string').describe('The description of the project category.'),
        'name?': type('string').describe(
          'The name of the project category. Required on create, optional on update.',
        ),
        'self?': type('string.url').describe('The URL of the project category.'),
      }),
    )
    .output(UpdatedProjectCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectCategoryId: t.procedure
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
  getRestApi3ProjectsFields: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The index of the first item to return in a page of results (page offset).'),
        'maxResults?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe('The maximum number of items to return per page.'),
        projectId: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The IDs of projects to return fields for.'),
        )
          .array()
          .describe('The IDs of projects to return fields for.'),
        workTypeId: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The IDs of work types (issue types) to return fields for.'),
        )
          .array()
          .describe('The IDs of work types (issue types) to return fields for.'),
        'fieldId?': type(
          type('string').describe(
            'The IDs of fields to return. If not provided, all fields are returned.',
          ),
        )
          .array()
          .describe('The IDs of fields to return. If not provided, all fields are returned.'),
      }),
    )
    .output(PageBean2ProjectFieldBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateKey: t.procedure
    .input(type({ 'key?': 'string' }))
    .output(ErrorCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectKey: t.procedure
    .input(type({ 'key?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectName: t.procedure
    .input(type({ name: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Redact: t.procedure
    .input(BulkRedactionRequestSchema)
    .output(type('string.uuid'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RedactStatusJobId: t.procedure
    .input(type({ jobId: 'string' }))
    .output(RedactionJobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Resolution: t.procedure.output(type(ResolutionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Resolution: t.procedure
    .input(CreateResolutionDetailsSchema)
    .output(ResolutionIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionDefault: t.procedure
    .input(SetDefaultResolutionRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionMove: t.procedure
    .input(ReorderIssueResolutionsRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionSearch: t.procedure
    .input(
      type({
        'startAt?': 'string',
        'maxResults?': 'string',
        'id?': 'string[]',
        'onlyDefault?': 'boolean',
      }),
    )
    .output(PageBeanResolutionJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResolutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionId: t.procedure
    .input(
      type({
        id: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the resolution.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The name of the resolution. Must be unique.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ResolutionId: t.procedure
    .input(type({ id: 'string', replaceWith: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Role: t.procedure.output(type(ProjectRoleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Role: t.procedure
    .input(CreateUpdateRoleRequestBeanSchema)
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RoleId: t.procedure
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
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3RoleId: t.procedure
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
        'description?': type('string').describe(
          'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
        ),
        'name?': type('string').describe(
          'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleId: t.procedure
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
        'description?': type('string').describe(
          'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
        ),
        'name?': type('string').describe(
          'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleId: t.procedure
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
        'swap?': type('bigint | number.integer')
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
  getRestApi3RoleIdActors: t.procedure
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
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleIdActors: t.procedure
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
        'group?': type('string[]').describe(
          'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
        ),
        'groupId?': type('string[]').describe(
          'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
        ),
        'user?': type('string[]').describe(
          'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleIdActors: t.procedure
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
        'user?': 'string',
        'groupId?': 'string',
        'group?': 'string',
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screens: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'queryString?': 'string',
        'scope?': type("'GLOBAL' | 'TEMPLATE' | 'PROJECT'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
      }),
    )
    .output(PageBeanScreenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Screens: t.procedure
    .input(ScreenDetailsSchema)
    .output(ScreenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensAddToDefaultFieldId: t.procedure
    .input(type({ fieldId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensTabs: t.procedure
    .input(
      type({
        'screenId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tabId?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResult?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenId: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'description?': type('string').describe(
          'The description of the screen. The maximum length is 255 characters.',
        ),
        'name?': type('string').describe(
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(ScreenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenId: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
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
  getRestApi3ScreensScreenIdAvailableFields: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(ScreenableFieldSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'projectKey?': 'string',
      }),
    )
    .output(type(ScreenableTabSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the screen tab.'),
        name: type('string').describe(
          'The name of the screen tab. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(ScreenableTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the screen tab.'),
        name: type('string').describe(
          'The name of the screen tab. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(ScreenableTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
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
  getRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'projectKey?': 'string',
      }),
    )
    .output(type(ScreenableFieldSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'skipFieldAssociation?': type('boolean').describe(
          'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
        ),
        fieldId: type('string').describe('The ID of the field to add.'),
      }),
    )
    .output(ScreenableFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabIdFieldsId: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFieldsIdMove: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
        'after?': type('string.url').describe(
          "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
        ),
        'position?': type("'Earlier' | 'Later' | 'First' | 'Last'").describe(
          "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdMovePos: t.procedure
    .input(
      type({
        screenId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tabId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pos: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screenscheme: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'expand?': 'string',
        'queryString?': 'string',
        'orderBy?': "'name' | '-name' | '+name' | 'id' | '-id' | '+id'",
      }),
    )
    .output(PageBeanScreenSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Screenscheme: t.procedure
    .input(ScreenSchemeDetailsSchema)
    .output(ScreenSchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(
      type({
        screenSchemeId: 'string',
        'description?': type('string').describe(
          'The description of the screen scheme. The maximum length is 255 characters.',
        ),
        'name?': type('string').describe(
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        ),
        'screens?': UpdateScreenTypesSchema.describe(
          'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(type({ screenSchemeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Search: t.procedure
    .input(
      type({
        'jql?': 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'validateQuery?': "'strict' | 'warn' | 'none' | 'true' | 'false'",
        'fields?': 'string[]',
        'expand?': 'string',
        'properties?': 'string[]',
        'fieldsByKeys?': 'boolean',
        'failFast?': 'boolean',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Search: t.procedure
    .input(SearchRequestBeanSchema)
    .output(SearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3SearchApproximateCount: t.procedure
    .input(JQLCountRequestBeanSchema)
    .output(JQLCountResultsBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SearchJql: t.procedure
    .input(
      type({
        'jql?': 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': 'string[]',
        'expand?': 'string',
        'properties?': 'string[]',
        'fieldsByKeys?': 'boolean',
        'failFast?': 'boolean',
        'reconcileIssues?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'includeArchivedProjects?': 'boolean',
      }),
    )
    .output(SearchAndReconcileResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3SearchJql: t.procedure
    .input(SearchAndReconcileRequestBeanSchema)
    .output(SearchAndReconcileResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SecuritylevelId: t.procedure
    .input(type({ id: 'string' }))
    .output(SecurityLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ServerInfo: t.procedure.output(ServerInformationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3SettingsColumns: t.procedure.output(type(ColumnItemSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3SettingsColumns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Status: t.procedure.output(type(StatusDetailsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3StatusIdOrName: t.procedure
    .input(type({ idOrName: 'string' }))
    .output(StatusDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuscategory: t.procedure.output(type(StatusCategorySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3StatuscategoryIdOrKey: t.procedure
    .input(type({ idOrKey: 'string' }))
    .output(StatusCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuses: t.procedure
    .input(type({ id: 'string[]' }))
    .output(type(JiraStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Statuses: t.procedure
    .input(StatusUpdateRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Statuses: t.procedure
    .input(StatusCreateRequestSchema)
    .output(type(JiraStatusSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Statuses: t.procedure
    .input(type({ id: 'string[]' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesByNames: t.procedure
    .input(type({ name: 'string[]', 'projectId?': 'string' }))
    .output(type(JiraStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesSearch: t.procedure
    .input(
      type({
        'projectId?': 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchString?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'statusCategory?': 'string',
        'includeGlobalStatuses?': 'boolean',
      }),
    )
    .output(PageOfStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      type({
        statusId: 'string',
        projectId: 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StatusProjectIssueTypeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectUsages: t.procedure
    .input(
      type({
        statusId: 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StatusProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdWorkflowUsages: t.procedure
    .input(
      type({
        statusId: 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StatusWorkflowUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3TaskTaskId: t.procedure
    .input(type({ taskId: 'string' }))
    .output(TaskProgressBeanObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3TaskTaskIdCancel: t.procedure
    .input(type({ taskId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UiModifications: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string',
      }),
    )
    .output(PageBeanUiModificationDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UiModifications: t.procedure
    .input(CreateUiModificationDetailsSchema)
    .output(UiModificationIdentifiersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UiModificationsUiModificationId: t.procedure
    .input(
      type({
        uiModificationId: 'string',
        'contexts?': type(UiModificationContextDetailsSchema)
          .array()
          .describe(
            'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
          ),
        'data?': type('string').describe(
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        ),
        'description?': type('string').describe(
          'The description of the UI modification. The maximum length is 255 characters.',
        ),
        'name?': type('string').describe(
          'The name of the UI modification. The maximum length is 255 characters.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UiModificationsUiModificationId: t.procedure
    .input(type({ uiModificationId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(type({ type: "'project' | 'issuetype' | 'priority'", entityId: 'string' }))
    .output(AvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(
      type({
        type: "'project' | 'issuetype' | 'priority'",
        entityId: 'string',
        'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarId: t.procedure
    .input(
      type({
        type: "'project' | 'issuetype' | 'priority'",
        owningObjectId: 'string',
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
  getRestApi3UniversalAvatarViewTypeType: t.procedure
    .input(
      type({
        type: "'issuetype' | 'project' | 'priority'",
        'size?': "'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'",
        'format?': "'png' | 'svg'",
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeAvatarId: t.procedure
    .input(
      type({
        type: "'issuetype' | 'project' | 'priority'",
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': "'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'",
        'format?': "'png' | 'svg'",
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeOwnerEntityId: t.procedure
    .input(
      type({
        type: "'issuetype' | 'project' | 'priority'",
        entityId: 'string',
        'size?': "'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'",
        'format?': "'png' | 'svg'",
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3User: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'username?': 'string',
        'key?': 'string',
        'expand?': 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3User: t.procedure
    .input(NewUserDetailsSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3User: t.procedure
    .input(
      type({
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'username?': 'string',
        'key?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableMultiProjectSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'username?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        projectKeys: 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'sessionId?': 'string',
        'username?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'project?': 'string',
        'issueKey?': 'string',
        'issueId?': 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'actionDescriptorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'recommend?': 'boolean',
        'accountType?': 'string[]',
        'appType?': 'string[]',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulk: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string[]',
        'key?': 'string[]',
        accountId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      }),
    )
    .output(PageBeanUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulkMigration: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string[]',
        'key?': 'string[]',
      }),
    )
    .output(type(UserMigrationBeanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserColumns: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'username?': 'string',
      }),
    )
    .output(type(ColumnItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserColumns: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserColumns: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'username?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmail: t.procedure
    .input(
      type({
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
      }),
    )
    .output(UnrestrictedUserEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmailBulk: t.procedure
    .input(
      type({
        accountId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      }),
    )
    .output(UnrestrictedUserEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserGroups: t.procedure
    .input(
      type({
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'username?': 'string',
        'key?': 'string',
      }),
    )
    .output(type(GroupNameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPermissionSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'username?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        permissions: 'string',
        'issueKey?': 'string',
        'projectKey?': 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPicker: t.procedure
    .input(
      type({
        query: 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'showAvatar?': 'boolean',
        'exclude?': 'string[]',
        'excludeAccountIds?': 'string[]',
        'avatarSize?': 'string',
        'excludeConnectUsers?': 'boolean',
      }),
    )
    .output(FoundUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserProperties: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'userKey?': 'string',
        'username?': 'string',
      }),
    )
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'userKey?': 'string',
        'username?': 'string',
        propertyKey: 'string',
      }),
    )
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'userKey?': 'string',
        'username?': 'string',
        propertyKey: 'string',
        body: 'unknown',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      type({
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'userKey?': 'string',
        'username?': 'string',
        propertyKey: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'username?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'property?': 'string',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQuery: t.procedure
    .input(
      type({
        query: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQueryKey: t.procedure
    .input(
      type({
        query: 'string',
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResult?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanUserKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserViewissueSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'username?': 'string',
        'accountId?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'issueKey?': 'string',
        'projectKey?': 'string',
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Users: t.procedure
    .input(
      type({
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UsersSearch: t.procedure
    .input(
      type({
        'startAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Version: t.procedure
    .input(VersionSchema)
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionId: t.procedure
    .input(type({ id: 'string', 'expand?': 'string' }))
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionId: t.procedure
    .input(
      type({
        id: 'string',
        'approvers?': type(VersionApproverSchema)
          .array()
          .describe(
            'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
          ),
        'archived?': type('boolean').describe(
          'Indicates that the version is archived. Optional when creating or updating a version.',
        ),
        'description?': type('string').describe(
          'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
        ),
        'driver?': type('string').describe(
          'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
        ),
        'expand?': type('string').describe(
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
        ),
        'issuesStatusForFixVersion?': VersionIssuesStatusSchema.describe(
          'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
        ),
        'moveUnfixedIssuesTo?': type('string.url').describe(
          'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
        ),
        'name?': type('string').describe(
          'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
        ),
        'operations?': type(SimpleLinkSchema)
          .array()
          .describe(
            'If the expand option `operations` is used, returns the list of operations available for this version.',
          ),
        'overdue?': type('boolean').describe('Indicates that the version is overdue.'),
        'project?': type('string').describe('Deprecated. Use `projectId`.'),
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
          ),
        'releaseDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
        ),
        'released?': type('boolean').describe(
          'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
        ),
        'self?': type('string.url').describe('The URL of the version.'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
        ),
        'userReleaseDate?': type('string').describe(
          "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
        ),
        'userStartDate?': type('string').describe(
          "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionId: t.procedure
    .input(type({ id: 'string', 'moveFixIssuesTo?': 'string', 'moveAffectedIssuesTo?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdMergetoMoveIssuesTo: t.procedure
    .input(type({ id: 'string', moveIssuesTo: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdMove: t.procedure
    .input(
      type({
        id: 'string',
        'after?': type('string.url').describe(
          'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
        ),
        'position?': type("'Earlier' | 'Later' | 'First' | 'Last'").describe(
          'An absolute position in which to place the moved version. Cannot be used with `after`.',
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedIssueCounts: t.procedure
    .input(type({ id: 'string' }))
    .output(VersionIssueCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedwork: t.procedure
    .input(type({ id: 'string' }))
    .output(type(VersionRelatedWorkSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdRelatedwork: t.procedure
    .input(
      type({
        id: 'string',
        category: type('string').describe('The category of the related work'),
        'issueId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
          ),
        'relatedWorkId?': type('string').describe(
          'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
        ),
        'title?': type('string').describe('The title of the related work'),
        'url?': type('string.url').describe(
          'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
        ),
      }),
    )
    .output(VersionRelatedWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRelatedwork: t.procedure
    .input(
      type({
        id: 'string',
        category: type('string').describe('The category of the related work'),
        'issueId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
          ),
        'relatedWorkId?': type('string').describe(
          'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
        ),
        'title?': type('string').describe('The title of the related work'),
        'url?': type('string.url').describe(
          'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
        ),
      }),
    )
    .output(VersionRelatedWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRemoveAndSwap: t.procedure
    .input(
      type({
        id: 'string',
        'customFieldReplacementList?': type(CustomFieldReplacementSchema)
          .array()
          .describe(
            'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
          ),
        'moveAffectedIssuesTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
          ),
        'moveFixIssuesTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdUnresolvedIssueCount: t.procedure
    .input(type({ id: 'string' }))
    .output(VersionUnresolvedIssuesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionVersionIdRelatedworkRelatedWorkId: t.procedure
    .input(type({ versionId: 'string', relatedWorkId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Webhook: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Webhook: t.procedure
    .input(WebhookRegistrationDetailsSchema)
    .output(ContainerForRegisteredWebhooksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Webhook: t.procedure.input(ContainerForWebhookIDsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3WebhookFailed: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(FailedWebhooksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WebhookRefresh: t.procedure
    .input(ContainerForWebhookIDsSchema)
    .output(WebhooksExpirationDateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowHistory: t.procedure
    .input(WorkflowHistoryReadRequestSchema)
    .output(WorkflowHistoryReadResponseDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowHistoryList: t.procedure
    .input(
      type({
        'expand?': 'string',
        'workflowId?': type('string').describe('The id of the workflow to read the history for.'),
      }),
    )
    .output(WorkflowHistoryListResponseDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowRuleConfig: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
        types: type("'postfunction' | 'condition' | 'validator'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'keys?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'workflowNames?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'withTags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'draft?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(PageBeanWorkflowTransitionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowRuleConfig: t.procedure
    .input(WorkflowTransitionRulesUpdateSchema)
    .output(WorkflowTransitionRulesUpdateErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowRuleConfigDelete: t.procedure
    .input(WorkflowsWithTransitionRulesDetailsSchema)
    .output(WorkflowTransitionRulesUpdateErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowSearch: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'workflowName?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'expand?': 'string',
        'queryString?': 'string',
        'orderBy?':
          "'name' | '-name' | '+name' | 'created' | '-created' | '+created' | 'updated' | '+updated' | '-updated'",
        'isActive?': 'boolean',
      }),
    )
    .output(PageBeanWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowEntityId: t.procedure.input(type({ entityId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      type({
        workflowId: 'string',
        projectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(WorkflowProjectIssueTypeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectUsages: t.procedure
    .input(
      type({
        workflowId: 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(WorkflowProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdWorkflowSchemes: t.procedure
    .input(
      type({
        workflowId: 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(WorkflowSchemeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Workflows: t.procedure
    .input(WorkflowReadRequestSchema)
    .output(WorkflowReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsCapabilities: t.procedure
    .input(type({ 'workflowId?': 'string', 'projectId?': 'string', 'issueTypeId?': 'string' }))
    .output(WorkflowCapabilitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCopy: t.procedure
    .input(WorkflowCopyRequestSchema)
    .output(WorkflowCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCreate: t.procedure
    .input(WorkflowCreateRequestSchema)
    .output(WorkflowCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCreateValidation: t.procedure
    .input(WorkflowCreateValidateRequestSchema)
    .output(WorkflowValidationErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsDefaultEditor: t.procedure
    .output(DefaultWorkflowEditorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsPreview: t.procedure
    .input(WorkflowPreviewRequestSchema)
    .output(WorkflowPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsSearch: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string',
        'queryString?': 'string',
        'orderBy?': 'string',
        'scope?': 'string',
        'isActive?': 'boolean',
        'projectId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(WorkflowSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsUpdate: t.procedure
    .input(WorkflowUpdateRequestSchema)
    .output(WorkflowUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsUpdateValidation: t.procedure
    .input(WorkflowUpdateValidateRequestBeanSchema)
    .output(WorkflowValidationErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Workflowscheme: t.procedure
    .input(
      type({
        'startAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PageBeanWorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Workflowscheme: t.procedure
    .input(WorkflowSchemeSchema)
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeProject: t.procedure
    .input(
      type({
        projectId: type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(ContainerOfWorkflowSchemeAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeProject: t.procedure
    .input(WorkflowSchemeProjectAssociationSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeProjectSwitch: t.procedure
    .input(WorkflowSchemeProjectSwitchBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeRead: t.procedure
    .input(WorkflowSchemeReadRequestSchema)
    .output(type(WorkflowSchemeReadResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdate: t.procedure
    .input(WorkflowSchemeUpdateRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdateMappings: t.procedure
    .input(WorkflowSchemeUpdateRequiredMappingsRequestSchema)
    .output(WorkflowSchemeUpdateRequiredMappingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeId: t.procedure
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
        'returnDraftIfExists?': 'boolean',
      }),
    )
    .output(WorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeId: t.procedure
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
        'defaultWorkflow?': type('string').describe(
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
        ),
        'description?': type('string').describe('The description of the workflow scheme.'),
        'draft?': type('boolean').describe('Whether the workflow scheme is a draft or not.'),
        'issueTypeMappings?': type({ '[string]': 'string' }).describe(
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        ),
        'issueTypes?': type({ '[string]': IssueTypeDetailsSchema }).describe(
          'The issue types available in Jira.',
        ),
        'lastModified?': type('string').describe(
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        ),
        'lastModifiedUser?': UserSchema.describe(
          'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        ),
        'name?': type('string').describe(
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
        ),
        'originalDefaultWorkflow?': type('string').describe(
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        ),
        'originalIssueTypeMappings?': type({ '[string]': 'string' }).describe(
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        ),
        'self?': 'string.url',
        'updateDraftIfNeeded?': type('boolean').describe(
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeId: t.procedure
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
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdCreatedraft: t.procedure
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
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDefault: t.procedure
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
        'returnDraftIfExists?': 'boolean',
      }),
    )
    .output(DefaultWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDefault: t.procedure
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
        'updateDraftIfNeeded?': type('boolean').describe(
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
        ),
        workflow: type('string').describe(
          'The name of the workflow to set as the default workflow.',
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDefault: t.procedure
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
        'updateDraftIfNeeded?': 'boolean',
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraft: t.procedure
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
    .output(WorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraft: t.procedure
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
        'defaultWorkflow?': type('string').describe(
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
        ),
        'description?': type('string').describe('The description of the workflow scheme.'),
        'draft?': type('boolean').describe('Whether the workflow scheme is a draft or not.'),
        'issueTypeMappings?': type({ '[string]': 'string' }).describe(
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        ),
        'issueTypes?': type({ '[string]': IssueTypeDetailsSchema }).describe(
          'The issue types available in Jira.',
        ),
        'lastModified?': type('string').describe(
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        ),
        'lastModifiedUser?': UserSchema.describe(
          'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        ),
        'name?': type('string').describe(
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
        ),
        'originalDefaultWorkflow?': type('string').describe(
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        ),
        'originalIssueTypeMappings?': type({ '[string]': 'string' }).describe(
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        ),
        'self?': 'string.url',
        'updateDraftIfNeeded?': type('boolean').describe(
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraft: t.procedure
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
  getRestApi3WorkflowschemeIdDraftDefault: t.procedure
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
    .output(DefaultWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftDefault: t.procedure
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
        'updateDraftIfNeeded?': type('boolean').describe(
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
        ),
        workflow: type('string').describe(
          'The name of the workflow to set as the default workflow.',
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftDefault: t.procedure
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
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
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
        issueType: 'string',
      }),
    )
    .output(IssueTypeWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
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
        issueType: 'string',
        'updateDraftIfNeeded?': type('boolean').describe(
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
        ),
        'workflow?': type('string').describe('The name of the workflow.'),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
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
        issueType: 'string',
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdDraftPublish: t.procedure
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
        'validateOnly?': 'boolean',
        'statusMappings?': type(StatusMappingSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Mappings of statuses to new statuses for issue types.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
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
        'workflowName?': 'string',
      }),
    )
    .output(IssueTypesWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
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
        workflowName: 'string',
        'defaultMapping?': type('boolean').describe(
          'Whether the workflow is the default workflow for the workflow scheme.',
        ),
        'issueTypes?': type('string[]').describe('The list of issue type IDs.'),
        'updateDraftIfNeeded?': type('boolean').describe(
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
        ),
        'workflow?': type('string').describe(
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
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
        workflowName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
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
        issueType: 'string',
        'returnDraftIfExists?': 'boolean',
      }),
    )
    .output(IssueTypeWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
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
        issueType: 'string',
        'updateDraftIfNeeded?': type('boolean').describe(
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
        ),
        'workflow?': type('string').describe('The name of the workflow.'),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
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
        issueType: 'string',
        'updateDraftIfNeeded?': 'boolean',
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdWorkflow: t.procedure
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
        'workflowName?': 'string',
        'returnDraftIfExists?': 'boolean',
      }),
    )
    .output(IssueTypesWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdWorkflow: t.procedure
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
        workflowName: 'string',
        'defaultMapping?': type('boolean').describe(
          'Whether the workflow is the default workflow for the workflow scheme.',
        ),
        'issueTypes?': type('string[]').describe('The list of issue type IDs.'),
        'updateDraftIfNeeded?': type('boolean').describe(
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
        ),
        'workflow?': type('string').describe(
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdWorkflow: t.procedure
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
        workflowName: 'string',
        'updateDraftIfNeeded?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsages: t.procedure
    .input(
      type({
        workflowSchemeId: 'string',
        'nextPageToken?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(WorkflowSchemeProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogDeleted: t.procedure
    .input(
      type({
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ChangedWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorklogList: t.procedure
    .input(
      type({
        'expand?': 'string',
        ids: type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('A list of worklog IDs.'),
      }),
    )
    .output(type(WorklogSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogUpdated: t.procedure
    .input(
      type({
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string',
      }),
    )
    .output(ChangedWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyProperties: t.procedure
    .input(type({ addonKey: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(type({ addonKey: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(type({ addonKey: 'string', propertyKey: 'string', body: 'unknown' }))
    .output(OperationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(type({ addonKey: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AppModuleDynamic: t.procedure.output(ConnectModulesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(ConnectModulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(type({ 'moduleKey?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationField: t.procedure
    .input(ConnectCustomFieldValuesSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationPropertiesEntityType: t.procedure
    .input(
      type({
        entityType:
          "'IssueProperty' | 'CommentProperty' | 'DashboardItemProperty' | 'IssueTypeProperty' | 'ProjectProperty' | 'UserProperty' | 'WorklogProperty' | 'BoardProperty' | 'SprintProperty'",
        body: type(type(EntityPropertyDetailsSchema).array()).and(type('1 <= unknown[] <= 50')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationWorkflowRuleSearch: t.procedure
    .input(WorkflowRulesSearchSchema)
    .output(WorkflowRulesSearchDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(type({ connectKey: 'string', jiraIssueFieldsKey: 'string' }))
    .output(TaskProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(
      type({
        connectKey: 'string',
        jiraIssueFieldsKey: 'string',
        'retriggerCompletedMigration?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1ServiceRegistry: t.procedure
    .input(type({ serviceIds: type('string[]').and(type('1 <= unknown[] <= 20')) }))
    .output(type(ServiceRegistrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppProperties: t.procedure
    .output(type({ 'keys?': type(type({ 'key?': 'string', 'self?': 'string' })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppPropertiesPropertyKey: t.procedure
    .input(type({ propertyKey: 'string' }))
    .output(type({ 'key?': 'string', 'value?': 'unknown' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestForge1AppPropertiesPropertyKey: t.procedure
    .input(type({ propertyKey: 'string', body: 'unknown' }))
    .output(OperationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestForge1AppPropertiesPropertyKey: t.procedure
    .input(type({ propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestInternalApiLatestWorklogBulk: t.procedure
    .input(BulkWorklogKeyRequestBeanSchema)
    .output(BulkWorklogKeyResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
