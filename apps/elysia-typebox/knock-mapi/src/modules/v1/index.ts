import { Elysia, t } from 'elysia'
import {
  AssetSchema,
  AssetCreateRequestSchema,
  AssetUploadSchema,
  AssetUploadRequestSchema,
  AudienceSchema,
  AudienceConditionSchema,
  AudienceRequestSchema,
  AudienceTriggerSchema,
  AuditLogSchema,
  BillingCreditBlockSchema,
  BillingSummarySchema,
  BillingUsageRecordSchema,
  BranchSchema,
  BrandingOverridesSchema,
  BroadcastSchema,
  BroadcastRequestSchema,
  BroadcastRunRequestSchema,
  BroadcastRunResponseSchema,
  BroadcastSendRequestSchema,
  ChannelSchema,
  ChannelEnvironmentSettingsSchema,
  ChannelGroupSchema,
  ChannelGroupRequestSchema,
  ChannelGroupRuleSchema,
  ChannelGroupRuleRequestSchema,
  ChannelProviderSchema,
  ChannelProviderSettingSchema,
  ChannelProvidersResponseSchema,
  ChatChannelSettingsSchema,
  ChatTemplateSchema,
  CloneGoalRequestSchema,
  CommitSchema,
  ConditionSchema,
  ConditionGroupSchema,
  ConditionGroupAllMatchSchema,
  ConditionGroupAnyMatchSchema,
  CreateEnvironmentRequestSchema,
  DelayTimeWindowSchema,
  DurationSchema,
  DynamicAudienceSchema,
  DynamicAudienceRequestSchema,
  EmailButtonSetBlockSchema,
  EmailButtonSetBlockButtonSchema,
  EmailChannelSettingsSchema,
  EmailDividerBlockSchema,
  EmailHtmlBlockSchema,
  EmailImageBlockSchema,
  EmailLayoutSchema,
  EmailLayoutRequestSchema,
  EmailMarkdownBlockSchema,
  EmailPartialBlockSchema,
  EmailTemplateSchema,
  EmailVisualBlocksSchema,
  EnvironmentSchema,
  EnvironmentDefaultsSchema,
  EnvironmentDefaultsPreferenceSetSchema,
  ExitCriteriaSchema,
  ExitCriteriaIntegrationSourceEventSchema,
  FeedbackSchema,
  FeedbackRequestSchema,
  GoalSchema,
  GoalAttachmentRequestSchema,
  GoalCompletedEventSchema,
  GoalConditionSchema,
  GoalRequestSchema,
  GoalResourceAttachmentSchema,
  GuideSchema,
  GuideActivationParamsSchema,
  GuideActivationUrlPatternSchema,
  GuideRequestSchema,
  GuideStepSchema,
  HeadlessAccountSchema,
  HeadlessAccountChallengeSchema,
  HeadlessAccountClaimSchema,
  HeadlessAccountClaimRequestSchema,
  HeadlessAccountCreateRequestSchema,
  HeadlessAccountStatusSchema,
  InAppFeedChannelSettingsSchema,
  InAppFeedTemplateSchema,
  InlineIdentifyUserRequestSchema,
  ItemSchemaSchema,
  ItemSchemaPropertySchema,
  MemberSchema,
  MemberUserSchema,
  MessageTypeSchema,
  MessageTypeBooleanFieldSchema,
  MessageTypeButtonFieldSchema,
  MessageTypeColorFieldSchema,
  MessageTypeImageFieldSchema,
  MessageTypeJsonFieldSchema,
  MessageTypeListFieldSchema,
  MessageTypeMarkdownFieldSchema,
  MessageTypeMultiSelectFieldSchema,
  MessageTypeNumberFieldSchema,
  MessageTypeRequestSchema,
  MessageTypeSelectFieldSchema,
  MessageTypeTextFieldSchema,
  MessageTypeTextareaFieldSchema,
  MessageTypeUrlFieldSchema,
  MessageTypeVariantSchema,
  PageInfoSchema,
  PartialSchema,
  PartialRequestSchema,
  PreferenceCategoriesResponseSchema,
  PreferenceCategorySchema,
  PreviewEmailLayoutRequestSchema,
  PreviewEmailLayoutResponseSchema,
  PreviewPartialRequestSchema,
  PreviewPartialResponseSchema,
  PreviewTemplateRequestSchema,
  PreviewTemplateResponseSchema,
  PreviewWorkflowTemplateRequestSchema,
  PreviewWorkflowTemplateResponseSchema,
  PromoteGroupSchema,
  PushChannelSettingsSchema,
  PushTemplateSchema,
  RecipientReferenceSchema,
  RequestTemplateSchema,
  ReusableRequestSchema,
  ReusableRequestRequestSchema,
  ReusableRequestSettingsSchema,
  RunWorkflowRequestSchema,
  RunWorkflowResponseSchema,
  SendWindowSchema,
  ShowWorkflowResponseSchema,
  SmsChannelSettingsSchema,
  SmsTemplateSchema,
  SourceSchema,
  SourceEnvironmentSettingsSchema,
  SourceEventSchema,
  SourceEventActionMappingSchema,
  SourceEventTriggerSchema,
  SourceEventsResponseSchema,
  SourceLogSchema,
  SourceLogActionSchema,
  SourceLogsResponseSchema,
  SourcePreprocessScriptSchema,
  SourceProviderResponseSchema,
  SourceProvidersResponseSchema,
  SourceRehearseRequestSchema,
  SourceRehearseResponseSchema,
  SourceRequestSchema,
  SourceStatusResponseSchema,
  SourcesResponseSchema,
  StaticAudienceSchema,
  StaticAudienceRequestSchema,
  TagSchema,
  TagRequestSchema,
  TagsResponseSchema,
  TranslationSchema,
  TranslationCommitResourceMetadataSchema,
  TranslationRequestSchema,
  TriggerParametersSchema,
  UpdateEnvironmentRequestSchema,
  UpsertEnvironmentDefaultsRequestSchema,
  VariableSchema,
  VariableRequestSchema,
  WarehouseSchema,
  WarehouseSyncSchema,
  WarehouseSyncChangeTrackingSchema,
  WarehouseSyncMappingSchema,
  WarehouseSyncRequestSchema,
  WarehouseSyncRunSchema,
  WarehouseSyncSettingsRequestSchema,
  WarehouseSyncSourceSchema,
  WarehouseSyncTargetSchema,
  WebhookSchema,
  WebhookRequestSchema,
  WebhookTemplateSchema,
  WhoamiResponseSchema,
  WorkflowSchema,
  WorkflowAIAgentStepSchema,
  WorkflowBatchStepSchema,
  WorkflowBranchStepSchema,
  WorkflowChatStepSchema,
  WorkflowDelayStepSchema,
  WorkflowEmailStepSchema,
  WorkflowFetchStepSchema,
  WorkflowInAppFeedStepSchema,
  WorkflowInAppGuideStepSchema,
  WorkflowPushStepSchema,
  WorkflowRandomCohortStepSchema,
  WorkflowRandomCohortStepBranchSchema,
  WorkflowRequestSchema,
  WorkflowSmsStepSchema,
  WorkflowStepSchema,
  WorkflowThrottleStepSchema,
  WorkflowTriggerEventsSchema,
  WorkflowTriggerWorkflowStepSchema,
  WorkflowUpdateDataStepSchema,
  WorkflowUpdateObjectStepSchema,
  WorkflowUpdateTenantStepSchema,
  WorkflowUpdateUserStepSchema,
  WorkflowWaitForEventAudienceEventSchema,
  WorkflowWaitForEventIntegrationSourceEventSchema,
  WorkflowWaitForEventMessageEventSchema,
  WorkflowWaitForEventRecipientEventSchema,
  WorkflowWaitForEventStepSchema,
  WorkflowWaitForEventWorkflowEventSchema,
  WorkflowWebhookStepSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Asset: AssetSchema,
    AssetCreateRequest: AssetCreateRequestSchema,
    AssetUpload: AssetUploadSchema,
    AssetUploadRequest: AssetUploadRequestSchema,
    Audience: AudienceSchema,
    AudienceCondition: AudienceConditionSchema,
    AudienceRequest: AudienceRequestSchema,
    AudienceTrigger: AudienceTriggerSchema,
    AuditLog: AuditLogSchema,
    BillingCreditBlock: BillingCreditBlockSchema,
    BillingSummary: BillingSummarySchema,
    BillingUsageRecord: BillingUsageRecordSchema,
    Branch: BranchSchema,
    BrandingOverrides: BrandingOverridesSchema,
    Broadcast: BroadcastSchema,
    BroadcastRequest: BroadcastRequestSchema,
    BroadcastRunRequest: BroadcastRunRequestSchema,
    BroadcastRunResponse: BroadcastRunResponseSchema,
    BroadcastSendRequest: BroadcastSendRequestSchema,
    Channel: ChannelSchema,
    ChannelEnvironmentSettings: ChannelEnvironmentSettingsSchema,
    ChannelGroup: ChannelGroupSchema,
    ChannelGroupRequest: ChannelGroupRequestSchema,
    ChannelGroupRule: ChannelGroupRuleSchema,
    ChannelGroupRuleRequest: ChannelGroupRuleRequestSchema,
    ChannelProvider: ChannelProviderSchema,
    ChannelProviderSetting: ChannelProviderSettingSchema,
    ChannelProvidersResponse: ChannelProvidersResponseSchema,
    ChatChannelSettings: ChatChannelSettingsSchema,
    ChatTemplate: ChatTemplateSchema,
    CloneGoalRequest: CloneGoalRequestSchema,
    Commit: CommitSchema,
    Condition: ConditionSchema,
    ConditionGroup: ConditionGroupSchema,
    ConditionGroupAllMatch: ConditionGroupAllMatchSchema,
    ConditionGroupAnyMatch: ConditionGroupAnyMatchSchema,
    CreateEnvironmentRequest: CreateEnvironmentRequestSchema,
    DelayTimeWindow: DelayTimeWindowSchema,
    Duration: DurationSchema,
    DynamicAudience: DynamicAudienceSchema,
    DynamicAudienceRequest: DynamicAudienceRequestSchema,
    EmailButtonSetBlock: EmailButtonSetBlockSchema,
    EmailButtonSetBlockButton: EmailButtonSetBlockButtonSchema,
    EmailChannelSettings: EmailChannelSettingsSchema,
    EmailDividerBlock: EmailDividerBlockSchema,
    EmailHtmlBlock: EmailHtmlBlockSchema,
    EmailImageBlock: EmailImageBlockSchema,
    EmailLayout: EmailLayoutSchema,
    EmailLayoutRequest: EmailLayoutRequestSchema,
    EmailMarkdownBlock: EmailMarkdownBlockSchema,
    EmailPartialBlock: EmailPartialBlockSchema,
    EmailTemplate: EmailTemplateSchema,
    EmailVisualBlocks: EmailVisualBlocksSchema,
    Environment: EnvironmentSchema,
    EnvironmentDefaults: EnvironmentDefaultsSchema,
    EnvironmentDefaultsPreferenceSet: EnvironmentDefaultsPreferenceSetSchema,
    ExitCriteria: ExitCriteriaSchema,
    ExitCriteriaIntegrationSourceEvent: ExitCriteriaIntegrationSourceEventSchema,
    Feedback: FeedbackSchema,
    FeedbackRequest: FeedbackRequestSchema,
    Goal: GoalSchema,
    GoalAttachmentRequest: GoalAttachmentRequestSchema,
    GoalCompletedEvent: GoalCompletedEventSchema,
    GoalCondition: GoalConditionSchema,
    GoalRequest: GoalRequestSchema,
    GoalResourceAttachment: GoalResourceAttachmentSchema,
    Guide: GuideSchema,
    GuideActivationParams: GuideActivationParamsSchema,
    GuideActivationUrlPattern: GuideActivationUrlPatternSchema,
    GuideRequest: GuideRequestSchema,
    GuideStep: GuideStepSchema,
    HeadlessAccount: HeadlessAccountSchema,
    HeadlessAccountChallenge: HeadlessAccountChallengeSchema,
    HeadlessAccountClaim: HeadlessAccountClaimSchema,
    HeadlessAccountClaimRequest: HeadlessAccountClaimRequestSchema,
    HeadlessAccountCreateRequest: HeadlessAccountCreateRequestSchema,
    HeadlessAccountStatus: HeadlessAccountStatusSchema,
    InAppFeedChannelSettings: InAppFeedChannelSettingsSchema,
    InAppFeedTemplate: InAppFeedTemplateSchema,
    InlineIdentifyUserRequest: InlineIdentifyUserRequestSchema,
    ItemSchema: ItemSchemaSchema,
    ItemSchemaProperty: ItemSchemaPropertySchema,
    Member: MemberSchema,
    MemberUser: MemberUserSchema,
    MessageType: MessageTypeSchema,
    MessageTypeBooleanField: MessageTypeBooleanFieldSchema,
    MessageTypeButtonField: MessageTypeButtonFieldSchema,
    MessageTypeColorField: MessageTypeColorFieldSchema,
    MessageTypeImageField: MessageTypeImageFieldSchema,
    MessageTypeJsonField: MessageTypeJsonFieldSchema,
    MessageTypeListField: MessageTypeListFieldSchema,
    MessageTypeMarkdownField: MessageTypeMarkdownFieldSchema,
    MessageTypeMultiSelectField: MessageTypeMultiSelectFieldSchema,
    MessageTypeNumberField: MessageTypeNumberFieldSchema,
    MessageTypeRequest: MessageTypeRequestSchema,
    MessageTypeSelectField: MessageTypeSelectFieldSchema,
    MessageTypeTextField: MessageTypeTextFieldSchema,
    MessageTypeTextareaField: MessageTypeTextareaFieldSchema,
    MessageTypeUrlField: MessageTypeUrlFieldSchema,
    MessageTypeVariant: MessageTypeVariantSchema,
    PageInfo: PageInfoSchema,
    Partial: PartialSchema,
    PartialRequest: PartialRequestSchema,
    PreferenceCategoriesResponse: PreferenceCategoriesResponseSchema,
    PreferenceCategory: PreferenceCategorySchema,
    PreviewEmailLayoutRequest: PreviewEmailLayoutRequestSchema,
    PreviewEmailLayoutResponse: PreviewEmailLayoutResponseSchema,
    PreviewPartialRequest: PreviewPartialRequestSchema,
    PreviewPartialResponse: PreviewPartialResponseSchema,
    PreviewTemplateRequest: PreviewTemplateRequestSchema,
    PreviewTemplateResponse: PreviewTemplateResponseSchema,
    PreviewWorkflowTemplateRequest: PreviewWorkflowTemplateRequestSchema,
    PreviewWorkflowTemplateResponse: PreviewWorkflowTemplateResponseSchema,
    PromoteGroup: PromoteGroupSchema,
    PushChannelSettings: PushChannelSettingsSchema,
    PushTemplate: PushTemplateSchema,
    RecipientReference: RecipientReferenceSchema,
    RequestTemplate: RequestTemplateSchema,
    ReusableRequest: ReusableRequestSchema,
    ReusableRequestRequest: ReusableRequestRequestSchema,
    ReusableRequestSettings: ReusableRequestSettingsSchema,
    RunWorkflowRequest: RunWorkflowRequestSchema,
    RunWorkflowResponse: RunWorkflowResponseSchema,
    SendWindow: SendWindowSchema,
    ShowWorkflowResponse: ShowWorkflowResponseSchema,
    SmsChannelSettings: SmsChannelSettingsSchema,
    SmsTemplate: SmsTemplateSchema,
    Source: SourceSchema,
    SourceEnvironmentSettings: SourceEnvironmentSettingsSchema,
    SourceEvent: SourceEventSchema,
    SourceEventActionMapping: SourceEventActionMappingSchema,
    SourceEventTrigger: SourceEventTriggerSchema,
    SourceEventsResponse: SourceEventsResponseSchema,
    SourceLog: SourceLogSchema,
    SourceLogAction: SourceLogActionSchema,
    SourceLogsResponse: SourceLogsResponseSchema,
    SourcePreprocessScript: SourcePreprocessScriptSchema,
    SourceProviderResponse: SourceProviderResponseSchema,
    SourceProvidersResponse: SourceProvidersResponseSchema,
    SourceRehearseRequest: SourceRehearseRequestSchema,
    SourceRehearseResponse: SourceRehearseResponseSchema,
    SourceRequest: SourceRequestSchema,
    SourceStatusResponse: SourceStatusResponseSchema,
    SourcesResponse: SourcesResponseSchema,
    StaticAudience: StaticAudienceSchema,
    StaticAudienceRequest: StaticAudienceRequestSchema,
    Tag: TagSchema,
    TagRequest: TagRequestSchema,
    TagsResponse: TagsResponseSchema,
    Translation: TranslationSchema,
    TranslationCommitResourceMetadata: TranslationCommitResourceMetadataSchema,
    TranslationRequest: TranslationRequestSchema,
    TriggerParameters: TriggerParametersSchema,
    UpdateEnvironmentRequest: UpdateEnvironmentRequestSchema,
    UpsertEnvironmentDefaultsRequest: UpsertEnvironmentDefaultsRequestSchema,
    Variable: VariableSchema,
    VariableRequest: VariableRequestSchema,
    Warehouse: WarehouseSchema,
    WarehouseSync: WarehouseSyncSchema,
    WarehouseSyncChangeTracking: WarehouseSyncChangeTrackingSchema,
    WarehouseSyncMapping: WarehouseSyncMappingSchema,
    WarehouseSyncRequest: WarehouseSyncRequestSchema,
    WarehouseSyncRun: WarehouseSyncRunSchema,
    WarehouseSyncSettingsRequest: WarehouseSyncSettingsRequestSchema,
    WarehouseSyncSource: WarehouseSyncSourceSchema,
    WarehouseSyncTarget: WarehouseSyncTargetSchema,
    Webhook: WebhookSchema,
    WebhookRequest: WebhookRequestSchema,
    WebhookTemplate: WebhookTemplateSchema,
    WhoamiResponse: WhoamiResponseSchema,
    Workflow: WorkflowSchema,
    WorkflowAIAgentStep: WorkflowAIAgentStepSchema,
    WorkflowBatchStep: WorkflowBatchStepSchema,
    WorkflowBranchStep: WorkflowBranchStepSchema,
    WorkflowChatStep: WorkflowChatStepSchema,
    WorkflowDelayStep: WorkflowDelayStepSchema,
    WorkflowEmailStep: WorkflowEmailStepSchema,
    WorkflowFetchStep: WorkflowFetchStepSchema,
    WorkflowInAppFeedStep: WorkflowInAppFeedStepSchema,
    WorkflowInAppGuideStep: WorkflowInAppGuideStepSchema,
    WorkflowPushStep: WorkflowPushStepSchema,
    WorkflowRandomCohortStep: WorkflowRandomCohortStepSchema,
    WorkflowRandomCohortStepBranch: WorkflowRandomCohortStepBranchSchema,
    WorkflowRequest: WorkflowRequestSchema,
    WorkflowSmsStep: WorkflowSmsStepSchema,
    WorkflowStep: WorkflowStepSchema,
    WorkflowThrottleStep: WorkflowThrottleStepSchema,
    WorkflowTriggerEvents: WorkflowTriggerEventsSchema,
    WorkflowTriggerWorkflowStep: WorkflowTriggerWorkflowStepSchema,
    WorkflowUpdateDataStep: WorkflowUpdateDataStepSchema,
    WorkflowUpdateObjectStep: WorkflowUpdateObjectStepSchema,
    WorkflowUpdateTenantStep: WorkflowUpdateTenantStepSchema,
    WorkflowUpdateUserStep: WorkflowUpdateUserStepSchema,
    WorkflowWaitForEventAudienceEvent: WorkflowWaitForEventAudienceEventSchema,
    WorkflowWaitForEventIntegrationSourceEvent: WorkflowWaitForEventIntegrationSourceEventSchema,
    WorkflowWaitForEventMessageEvent: WorkflowWaitForEventMessageEventSchema,
    WorkflowWaitForEventRecipientEvent: WorkflowWaitForEventRecipientEventSchema,
    WorkflowWaitForEventStep: WorkflowWaitForEventStepSchema,
    WorkflowWaitForEventWorkflowEvent: WorkflowWaitForEventWorkflowEventSchema,
    WorkflowWebhookStep: WorkflowWebhookStepSchema,
  })
  .get('/v1/variables/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVariableParams,
    response: { 200: 'Variable' },
    detail: {
      tags: ['Variables'],
      summary: 'Get a variable',
      description: 'Returns a single variable by key with per-environment value overrides.',
      operationId: 'getVariable',
    },
  })
  .put('/v1/variables/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertVariableParams,
    body: 'VariableRequest',
    response: { 200: 'Variable' },
    detail: {
      tags: ['Variables'],
      summary: 'Upsert a variable',
      description:
        'Creates or updates a variable by key, along with its per-environment overrides. On an update, any attribute or environment that is omitted or null is left unchanged, and an empty string unsets it. The response never includes the value of a secret variable.',
      operationId: 'upsertVariable',
    },
  })
  .delete('/v1/variables/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteVariableParams,
    query: V1Model.deleteVariableQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Variables'],
      summary: 'Delete a variable',
      description:
        'Deletes a variable and all of its environment overrides. When an environment is specified, only the override for that environment is cleared, so the default value applies there.',
      operationId: 'deleteVariable',
    },
  })
  .get('/v1/goals', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listGoalsQuery,
    response: { 200: V1Model.listGoalsResponse200 },
    detail: {
      tags: ['Goals'],
      summary: 'List goals',
      description: 'Returns a paginated list of goals for the given environment.',
      operationId: 'listGoals',
    },
  })
  .get('/v1/workflows/:workflow_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWorkflowParams,
    query: V1Model.getWorkflowQuery,
    response: { 200: 'ShowWorkflowResponse' },
    detail: {
      tags: ['Workflows'],
      summary: 'Get a workflow',
      description: 'Retrieve a workflow by its key in a given environment.',
      operationId: 'getWorkflow',
    },
  })
  .put('/v1/workflows/:workflow_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertWorkflowParams,
    query: V1Model.upsertWorkflowQuery,
    body: V1Model.upsertWorkflowBody,
    response: { 200: V1Model.upsertWorkflowResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'Upsert a workflow',
      description:
        "Updates a workflow of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertWorkflow',
    },
  })
  .delete('/v1/workflows/:workflow_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveWorkflowParams,
    query: V1Model.archiveWorkflowQuery,
    response: { 200: V1Model.archiveWorkflowResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'Archive a workflow',
      description:
        "Archives a workflow by key across all environments, not only the one in the request. The\ntoken needs the `workflows:manage` permission in every environment that holds a copy of the\nworkflow.\n\nArchiving renames the workflow's key in every environment, so a new workflow can use the key.\nThe archived workflow is deactivated and read-only. The response returns `result` with the\nvalue `success`, and the workflow with its archived key. Restore it with the unarchive\nendpoint, using its original key.\n\nReturns a 404 when no live workflow has the key, including when it's already archived.\n",
      operationId: 'archiveWorkflow',
    },
  })
  .get('/v1/commits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCommitParams,
    response: { 200: 'Commit' },
    detail: {
      tags: ['Commits'],
      summary: 'Get a commit',
      description: 'Retrieve a single commit by its ID.',
      operationId: 'getCommit',
    },
  })
  .get('/v1/sources/:key/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSourceStatusParams,
    query: V1Model.getSourceStatusQuery,
    response: { 200: 'SourceStatusResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'Get source status',
      description:
        'Returns source activity and workflow-trigger mappings that need action in the requested environment.',
      operationId: 'getSourceStatus',
    },
  })
  .put('/v1/partials/:partial_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validatePartialParams,
    query: V1Model.validatePartialQuery,
    body: V1Model.validatePartialBody,
    response: { 200: V1Model.validatePartialResponse200 },
    detail: {
      tags: ['Partials'],
      summary: 'Validate a partial',
      description:
        'Validates a partial payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validatePartial',
    },
  })
  .get('/v1/channel_providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ChannelProvidersResponse' },
    detail: {
      tags: ['Channels'],
      summary: 'List channel providers',
      description:
        "Returns the providers available for creating channels, with the settings each provider takes.\nProviders that existing channels use but new channels can't are left out; get them with\n`getChannelProvider`. Settings marked `secret` are write-only: a channel's secret values are\nnever returned.\n\nSome providers require more settings depending on another setting's value, such as the\ncertificate or token fields for APNs' `auth_scheme`. Those are checked when the channel's\nsettings are saved.\n",
      operationId: 'listChannelProviders',
    },
  })
  .get('/v1/whoami', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WhoamiResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Verify scope',
      description:
        'Return information about the current calling scope. Will either be a service token or from an OAuth context.',
      operationId: 'getWhoami',
    },
  })
  .get('/v1/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSourcesQuery,
    response: { 200: 'SourcesResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'List sources',
      description: 'Returns connected sources for the project.',
      operationId: 'listSources',
    },
  })
  .post('/v1/email_layouts/preview', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.previewEmailLayoutQuery,
    body: 'PreviewEmailLayoutRequest',
    response: { 200: 'PreviewEmailLayoutResponse' },
    detail: {
      tags: ['Email layouts'],
      summary: 'Preview an email layout',
      description:
        'Renders an email layout preview, without requiring a layout to be persisted within Knock.\nThis is useful for previewing layouts in isolation, before saving them.\n',
      operationId: 'previewEmailLayout',
    },
  })
  .put('/v1/workflows/:workflow_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateWorkflowParams,
    query: V1Model.validateWorkflowQuery,
    body: V1Model.validateWorkflowBody,
    response: { 200: V1Model.validateWorkflowResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'Validate a workflow',
      description:
        'Validates a workflow payload without persisting it. Some read-only fields will be empty as they are generated by the system when persisted.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateWorkflow',
    },
  })
  .get('/v1/message_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listMessageTypesQuery,
    response: { 200: V1Model.listMessageTypesResponse200 },
    detail: {
      tags: ['Message types'],
      summary: 'List message types',
      description:
        'Returns a paginated list of message types. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
      operationId: 'listMessageTypes',
    },
  })
  .get('/v1/goals/:goal_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getGoalParams,
    query: V1Model.getGoalQuery,
    response: { 200: 'Goal' },
    detail: {
      tags: ['Goals'],
      summary: 'Get a goal',
      description: 'Retrieve a goal by its key in a given environment.',
      operationId: 'getGoal',
    },
  })
  .put('/v1/goals/:goal_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertGoalParams,
    query: V1Model.upsertGoalQuery,
    body: V1Model.upsertGoalBody,
    response: { 200: V1Model.upsertGoalResponse200 },
    detail: {
      tags: ['Goals'],
      summary: 'Upsert a goal',
      description:
        'Updates a goal of a given key, or creates a new one if it does not yet exist. The goal is published immediately; this endpoint does not accept a commit parameter.',
      operationId: 'upsertGoal',
    },
  })
  .delete('/v1/goals/:goal_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveGoalParams,
    query: V1Model.archiveGoalQuery,
    response: { 200: V1Model.archiveGoalResponse200 },
    detail: {
      tags: ['Goals'],
      summary: 'Archive a goal',
      description:
        'Archives a given goal in this environment. Refuses if a workflow, guide, or broadcast in this environment is attached to the goal.',
      operationId: 'archiveGoal',
    },
  })
  .get('/v1/environments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listEnvironmentsQuery,
    response: { 200: V1Model.listEnvironmentsResponse200 },
    detail: {
      tags: ['Environments'],
      summary: 'List environments',
      description: 'Returns a paginated list of visible environments in catalog order.',
      operationId: 'listEnvironments',
    },
  })
  .post('/v1/environments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEnvironmentRequest',
    response: { 201: 'Environment' },
    detail: {
      tags: ['Environments'],
      summary: 'Create an environment',
      description:
        "Creates an environment. The slug is derived from the `name`. Without `preceding_environment`, the environment is placed just before Production. Creating an environment also creates its public and secret API keys and copies the project's variables, channel and source settings, and preference center into it. Everything committed in the preceding environment is then promoted into it asynchronously, so its content may not be available as soon as this request returns. Requires environments to be enabled on the account.",
      operationId: 'createEnvironment',
    },
  })
  .delete('/v1/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveAssetParams,
    response: { 200: V1Model.archiveAssetResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Archive an asset',
      description:
        'Archives a library or template image asset by id. The stored file remains at its URL. Other asset types, unknown ids, and already archived assets are not found. Assets are account-wide and do not require an environment parameter.',
      operationId: 'archiveAsset',
    },
  })
  .get('/v1/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAssetsQuery,
    response: { 200: V1Model.listAssetsResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'List assets',
      description:
        'Returns a paginated list of active account assets. Assets are account-wide and do not require an environment parameter.',
      operationId: 'listAssets',
    },
  })
  .post('/v1/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetCreateRequest',
    response: { 201: 'Asset' },
    detail: {
      tags: ['Assets'],
      summary: 'Create an asset',
      description:
        'Records a library asset after the file has been uploaded to the key from an upload request. The asset is always a library asset. Assets are account-wide and do not require an environment parameter.',
      operationId: 'createAsset',
    },
  })
  .get('/v1/broadcasts/:broadcast_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBroadcastParams,
    query: V1Model.getBroadcastQuery,
    response: { 200: 'Broadcast' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get a broadcast',
      description: 'Get a broadcast by its key in a given environment.',
      operationId: 'getBroadcast',
    },
  })
  .put('/v1/broadcasts/:broadcast_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertBroadcastParams,
    query: V1Model.upsertBroadcastQuery,
    body: V1Model.upsertBroadcastBody,
    response: { 200: V1Model.upsertBroadcastResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Upsert a broadcast',
      description:
        'Updates a broadcast of a given key, or creates a new one if it does not yet exist.\n',
      operationId: 'upsertBroadcast',
    },
  })
  .delete('/v1/broadcasts/:broadcast_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveBroadcastParams,
    query: V1Model.archiveBroadcastQuery,
    response: { 200: V1Model.archiveBroadcastResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Archive a broadcast',
      description:
        "Archives a broadcast in a given environment. A broadcast lives in one environment, so no\nother environment is changed.\n\nArchiving renames the broadcast's key, so a new broadcast can use the key. It also cancels a\nscheduled send, returning the broadcast to draft, and detaches its goal. A sent broadcast can\nbe archived too. Restore it with the unarchive endpoint, using its original key.\n\nReturns a 404 when no live broadcast has the key, including when it's already archived.\n",
      operationId: 'archiveBroadcast',
    },
  })
  .post('/v1/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackRequest',
    response: { 201: V1Model.createFeedbackResponse201 },
    detail: {
      tags: ['Feedback'],
      summary: 'Send feedback',
      description:
        'Sends bugs, friction, and feature requests to the Knock team. Agents can use this to report issues they encounter while completing a task. Do not include secrets or personally identifiable information.',
      operationId: 'createFeedback',
    },
  })
  .post('/v1/templates/preview', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.previewTemplateQuery,
    body: 'PreviewTemplateRequest',
    response: { 200: 'PreviewTemplateResponse' },
    detail: {
      tags: ['Templates'],
      summary: 'Preview a template',
      description:
        'Renders a template preview, without requiring a template to be persisted within Knock.\nThis is useful for previewing templates in isolation, without the need to use a workflow.\n\nFor email templates, you can optionally specify a layout by key or provide inline layout content.\n',
      operationId: 'previewTemplate',
    },
  })
  .put('/v1/guides/:guide_key/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateGuideParams,
    query: V1Model.activateGuideQuery,
    body: 'GuideActivationParams',
    response: { 200: V1Model.activateGuideResponse200 },
    detail: {
      tags: ['Guides'],
      summary: 'Activate a guide',
      description:
        'Activates (or deactivates) a guide in a given environment. You can either set the active status immediately or schedule it.\n\nNote: This immediately enables or disables a guide in a given environment without needing to go through environment promotion.\n',
      operationId: 'activateGuide',
    },
  })
  .put('/v1/audiences/:audience_key/discard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.discardAudienceChangesParams,
    query: V1Model.discardAudienceChangesQuery,
    response: { 200: V1Model.discardAudienceChangesResponse200 },
    detail: {
      tags: ['Audiences'],
      summary: "Discard an audience's uncommitted changes",
      description:
        "Discards the uncommitted changes to an audience in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the audience unchanged when it has no uncommitted changes. Returns a 422 when the\naudience has never been committed, or can't be changed in the environment. Audiences aren't\nbranched, so passing a `branch` returns a 422.\n",
      operationId: 'discardAudienceChanges',
    },
  })
  .put('/v1/commits/promote', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.promoteAllCommitsQuery,
    response: { 200: V1Model.promoteAllCommitsResponse200 },
    detail: {
      tags: ['Commits'],
      summary: 'Promote all changes',
      description:
        'Promote all changes across all resources to the target environment from its preceding environment.',
      operationId: 'promoteAllCommits',
    },
  })
  .put('/v1/warehouse_syncs/:warehouse_sync_key/run', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.runWarehouseSyncParams,
    query: V1Model.runWarehouseSyncQuery,
    response: { 200: V1Model.runWarehouseSyncResponse200 },
    detail: {
      tags: ['Warehouse syncs'],
      summary: 'Run a warehouse sync',
      description:
        'Starts a run of the published warehouse sync now, instead of waiting for its schedule. Refused while a run is in progress.',
      operationId: 'runWarehouseSync',
    },
  })
  .get('/v1/guides', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listGuidesQuery,
    response: { 200: V1Model.listGuidesResponse200 },
    detail: {
      tags: ['Guides'],
      summary: 'List guides',
      description: 'Returns a paginated list of guides available in a given environment.',
      operationId: 'listGuides',
    },
  })
  .post('/v1/headless_accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HeadlessAccountCreateRequest',
    response: {
      201: 'HeadlessAccount',
      400: V1Model.createHeadlessAccountResponse400,
      403: V1Model.createHeadlessAccountResponse403,
      429: V1Model.createHeadlessAccountResponse429,
      500: V1Model.createHeadlessAccountResponse500,
      503: V1Model.createHeadlessAccountResponse503,
    },
    detail: {
      tags: ['Headless accounts'],
      summary: 'Create a headless account',
      description:
        'Creates an account that has no owner yet, and returns a service token the agent uses to work in it. The account is deleted after 24 hours unless a person claims it. This endpoint needs no authentication and is rate limited. It can require a solved proof-of-work challenge; when it does and none is sent, the 400 response carries a challenge to solve.',
      operationId: 'createHeadlessAccount',
    },
  })
  .get('/v1/audiences', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAudiencesQuery,
    response: { 200: V1Model.listAudiencesResponse200 },
    detail: {
      tags: ['Audiences'],
      summary: 'List audiences',
      description: 'Returns a paginated list of audiences for the given environment.',
      operationId: 'listAudiences',
    },
  })
  .post('/v1/headless_accounts/challenge', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'HeadlessAccountChallenge',
      403: V1Model.createHeadlessAccountChallengeResponse403,
      429: V1Model.createHeadlessAccountChallengeResponse429,
      503: V1Model.createHeadlessAccountChallengeResponse503,
    },
    detail: {
      tags: ['Headless accounts'],
      summary: 'Get a proof-of-work challenge',
      description:
        'Returns a proof-of-work challenge to solve before creating a headless account. The difficulty can change, so get a new challenge for each account. This endpoint needs no authentication.',
      operationId: 'createHeadlessAccountChallenge',
    },
  })
  .put('/v1/reusable_requests/:reusable_request_key/discard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.discardReusableRequestChangesParams,
    query: V1Model.discardReusableRequestChangesQuery,
    response: { 200: V1Model.discardReusableRequestChangesResponse200 },
    detail: {
      tags: ['Reusable requests'],
      summary: "Discard a reusable request's uncommitted changes",
      description:
        "Discards the uncommitted changes to a reusable request in a given environment, returning it\nto its last committed version. Other environments aren't changed.\n\nReturns the reusable request unchanged when it has no uncommitted changes. Returns a 422 when\nthe reusable request has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardReusableRequestChanges',
    },
  })
  .get('/v1/translations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listTranslationsQuery,
    response: { 200: V1Model.listTranslationsResponse200 },
    detail: {
      tags: ['Translations'],
      summary: 'List translations',
      description:
        'Returns a paginated list of translations available in a given environment. The translations are returned in alphabetical order by locale code.\n',
      operationId: 'listTranslations',
    },
  })
  .get('/v1/translations/:locale_code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTranslationParams,
    query: V1Model.getTranslationQuery,
    response: { 200: V1Model.getTranslationResponse200 },
    detail: {
      tags: ['Translations'],
      summary: 'Get translation',
      description: 'Retrieve a translation by its locale and namespace, in a given environment.',
      operationId: 'getTranslation',
    },
  })
  .put('/v1/translations/:locale_code', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertTranslationParams,
    query: V1Model.upsertTranslationQuery,
    body: V1Model.upsertTranslationBody,
    response: { 200: V1Model.upsertTranslationResponse200 },
    detail: {
      tags: ['Translations'],
      summary: 'Upsert translation',
      description:
        "Updates a translation of a given locale code + namespace, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertTranslation',
    },
  })
  .put('/v1/broadcasts/:broadcast_key/unarchive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveBroadcastParams,
    query: V1Model.unarchiveBroadcastQuery,
    response: { 200: V1Model.unarchiveBroadcastResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Unarchive a broadcast',
      description:
        "Restores an archived broadcast in a given environment by its original key. When the key was\narchived more than once, the most recent archive is restored.\n\nA broadcast that was scheduled when it was archived comes back as a draft, and a sent\nbroadcast stays sent.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nbroadcast uses the key.\n",
      operationId: 'unarchiveBroadcast',
    },
  })
  .put('/v1/goals/:goal_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateGoalParams,
    query: V1Model.validateGoalQuery,
    body: V1Model.validateGoalBody,
    response: { 200: V1Model.validateGoalResponse200 },
    detail: {
      tags: ['Goals'],
      summary: 'Validate a goal',
      description: 'Validates a goal payload without persisting it.',
      operationId: 'validateGoal',
    },
  })
  .put('/v1/tags/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertTagParams,
    body: V1Model.upsertTagBody,
    response: { 200: V1Model.upsertTagResponse200 },
    detail: {
      tags: ['Tags'],
      summary: 'Upsert a tag',
      description:
        'Creates a tag by name. If a tag with the same name already exists, updates its description and color. Omitted description and color fields are set to null.',
      operationId: 'upsertTag',
    },
  })
  .delete('/v1/tags/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTagParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Deletes a tag by name.',
      operationId: 'deleteTag',
    },
  })
  .post('/v1/sources/:key/rehearse', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.rehearseSourceParams,
    query: V1Model.rehearseSourceQuery,
    body: 'SourceRehearseRequest',
    response: { 200: 'SourceRehearseResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'Rehearse a source event',
      description:
        "Sends an arbitrary payload through the source's parse, preprocess, and mapping pipeline in the requested environment. This endpoint cannot be run in production environments.",
      operationId: 'rehearseSource',
    },
  })
  .get('/v1/schemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSchemasQuery,
    response: { 200: V1Model.listSchemasResponse200 },
    detail: {
      tags: ['Schemas'],
      summary: 'List item schemas',
      description:
        'Retrieve the configuration for all managed item schemas (`user`, `tenant`, and `object`) in a given environment. Branch-qualified reads return the schemas inherited from the parent environment.',
      operationId: 'listSchemas',
    },
  })
  .get('/v1/channel_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listChannelGroupsQuery,
    response: { 200: V1Model.listChannelGroupsResponse200 },
    detail: {
      tags: ['Channel Groups'],
      summary: 'List channel groups',
      description:
        'Returns a paginated list of channel groups. Note: the list of channel groups is across the entire account, not scoped to an environment.',
      operationId: 'listChannelGroups',
    },
  })
  .get('/v1/partials/:partial_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPartialParams,
    query: V1Model.getPartialQuery,
    response: { 200: 'Partial' },
    detail: {
      tags: ['Partials'],
      summary: 'Get a partial',
      description: 'Get a partial by its key.',
      operationId: 'getPartial',
    },
  })
  .put('/v1/partials/:partial_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertPartialParams,
    query: V1Model.upsertPartialQuery,
    body: V1Model.upsertPartialBody,
    response: { 200: V1Model.upsertPartialResponse200 },
    detail: {
      tags: ['Partials'],
      summary: 'Upsert a partial',
      description:
        "Updates a partial of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertPartial',
    },
  })
  .delete('/v1/partials/:partial_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archivePartialParams,
    query: V1Model.archivePartialQuery,
    response: { 200: V1Model.archivePartialResponse200 },
    detail: {
      tags: ['Partials'],
      summary: 'Archive a partial',
      description:
        "Archives a partial by key across all environments, not only the one in the request. The\ntoken needs the `partials:manage` permission in every environment that holds a copy of the\npartial.\n\nArchiving renames the partial's key in every environment, so a new partial can use the key.\nTemplates that reference the archived partial keep using it until their workflow is next\ncommitted, and it can't be added to new templates. Restore it with the unarchive endpoint,\nusing its original key.\n\nReturns a 422 with the code `partial_in_use` while a workflow or an unsent broadcast in any\nenvironment uses the partial. Remove it from them first. Returns a 404 when no live partial\nhas the key, including when it's already archived.\n",
      operationId: 'archivePartial',
    },
  })
  .get('/v1/variables', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listVariablesQuery,
    response: { 200: V1Model.listVariablesResponse200 },
    detail: {
      tags: ['Variables'],
      summary: 'List variables',
      description:
        'Returns a list of variables. When an environment is specified, returns per-environment variables. Otherwise, returns project-scoped variables with per-environment overrides.',
      operationId: 'listVariables',
    },
  })
  .get('/v1/guides/:guide_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getGuideParams,
    query: V1Model.getGuideQuery,
    response: { 200: 'Guide' },
    detail: {
      tags: ['Guides'],
      summary: 'Get a guide',
      description: 'Get a guide by its key.',
      operationId: 'getGuide',
    },
  })
  .put('/v1/guides/:guide_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertGuideParams,
    query: V1Model.upsertGuideQuery,
    body: V1Model.upsertGuideBody,
    response: { 200: V1Model.upsertGuideResponse200 },
    detail: {
      tags: ['Guides'],
      summary: 'Upsert a guide',
      description:
        "Updates a guide of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertGuide',
    },
  })
  .delete('/v1/guides/:guide_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveGuideParams,
    query: V1Model.archiveGuideQuery,
    response: { 200: V1Model.archiveGuideResponse200 },
    detail: {
      tags: ['Guides'],
      summary: 'Archive a guide',
      description: 'Archives a given guide across all environments.',
      operationId: 'archiveGuide',
    },
  })
  .get('/v1/sources/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSourceParams,
    query: V1Model.getSourceQuery,
    response: { 200: 'Source' },
    detail: {
      tags: ['Sources'],
      summary: 'Get a source',
      description:
        'Returns a source with environment-specific settings, preprocess scripts, and event mappings.',
      operationId: 'getSource',
    },
  })
  .put('/v1/sources/:key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertSourceParams,
    query: V1Model.upsertSourceQuery,
    body: V1Model.upsertSourceBody,
    response: { 200: V1Model.upsertSourceResponse200 },
    detail: {
      tags: ['Sources'],
      summary: 'Upsert a source',
      description:
        'Creates or updates a source with environment-specific settings, preprocess scripts, and event mappings.',
      operationId: 'upsertSource',
    },
  })
  .delete('/v1/sources/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSourceParams,
    query: V1Model.deleteSourceQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Sources'],
      summary: 'Delete a source',
      description:
        "Deletes a source by key from every environment in the project, not only the one in the\nrequest. The token needs the `sources:manage` permission in every environment. Sources aren't\nbranched, so the `branch` parameter isn't accepted.\n\nDeleting removes the source's settings in every environment and deactivates its event\nmappings, so its events stop triggering workflows. The workflows themselves are kept. The key\nis freed for a new source. A deleted source can't be restored.\n\nReturns a 422 with the code `source_in_use` while a goal, or a workflow's exit criteria,\nreferences the source in any environment. Archive those goals or remove those exit criteria\nfirst. Returns a 404 when no source has the key.\n",
      operationId: 'deleteSource',
    },
  })
  .put('/v1/reusable_requests/:reusable_request_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateReusableRequestParams,
    query: V1Model.validateReusableRequestQuery,
    body: V1Model.validateReusableRequestBody,
    response: { 200: V1Model.validateReusableRequestResponse200 },
    detail: {
      tags: ['Reusable requests'],
      summary: 'Validate a reusable request',
      description:
        'Validates a reusable request payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateReusableRequest',
    },
  })
  .put('/v1/commits/:id/promote', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.promoteOneCommitParams,
    response: { 200: V1Model.promoteOneCommitResponse200 },
    detail: {
      tags: ['Commits'],
      summary: 'Promote one commit',
      description: 'Promotes one change to the subsequent environment.',
      operationId: 'promoteOneCommit',
    },
  })
  .get('/v1/headless_accounts/status', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'HeadlessAccountStatus',
      403: V1Model.getHeadlessAccountStatusResponse403,
      429: V1Model.getHeadlessAccountStatusResponse429,
    },
    detail: {
      tags: ['Headless accounts'],
      summary: "Get a headless account's status",
      description:
        'Returns whether the headless account is still being set up, waiting to be claimed, claimed by a person, or past its claim window, and the monthly usage limits it has until it is claimed. Agents poll this endpoint to find out when a person has claimed the account.',
      operationId: 'getHeadlessAccountStatus',
    },
  })
  .put('/v1/message_types/:message_type_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateMessageTypeParams,
    query: V1Model.validateMessageTypeQuery,
    body: V1Model.validateMessageTypeBody,
    response: { 200: V1Model.validateMessageTypeResponse200 },
    detail: {
      tags: ['Message types'],
      summary: 'Validate message type',
      description:
        'Validates a message type payload without persisting it.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development.\n',
      operationId: 'validateMessageType',
    },
  })
  .put('/v1/workflows/:workflow_key/unarchive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveWorkflowParams,
    query: V1Model.unarchiveWorkflowQuery,
    response: { 200: V1Model.unarchiveWorkflowResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'Unarchive a workflow',
      description:
        "Restores an archived workflow by its original key, with every copy archived alongside it in\nother environments. The token needs the `workflows:manage` permission in every environment\nthat holds a copy of the archived workflow.\n\nThe workflow comes back inactive with its original key, so activate it to run it again. When\nthe key was archived more than once, the most recent archive in the environment is restored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nworkflow uses the key.\n",
      operationId: 'unarchiveWorkflow',
    },
  })
  .get('/v1/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listChannelsQuery,
    response: { 200: V1Model.listChannelsResponse200 },
    detail: {
      tags: ['Channels'],
      summary: 'List channels',
      description:
        'Returns a paginated list of channels. Note: the list of channels is across the entire account, not scoped to an environment.',
      operationId: 'listChannels',
    },
  })
  .get('/v1/environments/:environment_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEnvironmentParams,
    response: { 200: 'Environment' },
    detail: {
      tags: ['Environments'],
      summary: 'Get an environment',
      description: 'Returns a single environment by the `environment_slug`.',
      operationId: 'getEnvironment',
    },
  })
  .put('/v1/environments/:environment_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateEnvironmentParams,
    body: 'UpdateEnvironmentRequest',
    response: { 200: 'Environment' },
    detail: {
      tags: ['Environments'],
      summary: 'Update an environment',
      description:
        "Updates an environment. Omitted fields are left unchanged, and at least one field is required. What can change depends on the environment's `owner`. Environments you create (`user`) can change `name`, `label_color` and `hide_pii_data`. Renaming one also changes its slug, and the response holds the new slug. Later requests must use the new slug, and permission groups that reference the environment are updated to match. Production can change its `name`, but its slug stays `production`. Other Knock-defined environments, such as Development, can only change `label_color` and `hide_pii_data`. Sending them a `name` other than their current one returns an error.",
      operationId: 'updateEnvironment',
    },
  })
  .delete('/v1/environments/:environment_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEnvironmentParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Delete an environment',
      description:
        "Deletes an environment you created (`owner` is `user`). Every API key in the environment is revoked first, so any integration still using those keys stops working. A deleted environment can't be restored from the API or the dashboard. Knock-defined environments, such as Development and Production, can't be deleted. To delete a branch, use the delete branch endpoint.",
      operationId: 'deleteEnvironment',
    },
  })
  .get('/v1/partials', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listPartialsQuery,
    response: { 200: V1Model.listPartialsResponse200 },
    detail: {
      tags: ['Partials'],
      summary: 'List partials',
      description: 'List all partials for a given environment.',
      operationId: 'listPartials',
    },
  })
  .get('/v1/channel_providers/:provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getChannelProviderParams,
    response: { 200: 'ChannelProvider' },
    detail: {
      tags: ['Channels'],
      summary: 'Get a channel provider',
      description:
        "Returns a channel provider with the settings it takes. This includes providers that existing\nchannels use but new channels can't, which `listChannelProviders` leaves out. Settings marked\n`secret` are write-only: a channel's secret values are never returned.\n\nReturns a 404 when no provider has the id, or when the provider isn't enabled for the account.\n",
      operationId: 'getChannelProvider',
    },
  })
  .put('/v1/warehouse_syncs/:warehouse_sync_key/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateWarehouseSyncSettingsParams,
    query: V1Model.updateWarehouseSyncSettingsQuery,
    body: 'WarehouseSyncSettingsRequest',
    response: { 200: V1Model.updateWarehouseSyncSettingsResponse200 },
    detail: {
      tags: ['Warehouse syncs'],
      summary: "Update a warehouse sync's settings",
      description:
        "Pauses or resumes a warehouse sync, or changes how often it runs. Settings take effect right away and don't need a publish.",
      operationId: 'updateWarehouseSyncSettings',
    },
  })
  .get('/v1/message_types/:message_type_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMessageTypeParams,
    query: V1Model.getMessageTypeQuery,
    response: { 200: 'MessageType' },
    detail: {
      tags: ['Message types'],
      summary: 'Get message type',
      description:
        'Retrieve a message type by its key. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
      operationId: 'getMessageType',
    },
  })
  .put('/v1/message_types/:message_type_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertMessageTypeParams,
    query: V1Model.upsertMessageTypeQuery,
    body: V1Model.upsertMessageTypeBody,
    response: { 200: V1Model.upsertMessageTypeResponse200 },
    detail: {
      tags: ['Message types'],
      summary: 'Upsert message type',
      description:
        'Updates a message type, or creates a new one if it does not yet exist.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development. Requests\nagainst other root environments read and write that same catalog.\n',
      operationId: 'upsertMessageType',
    },
  })
  .get('/v1/members/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMemberParams,
    response: { 200: 'Member' },
    detail: {
      tags: ['Members'],
      summary: 'Get a member',
      description: 'Returns a single member by their ID.',
      operationId: 'getMember',
    },
  })
  .delete('/v1/members/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeMemberParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Remove a member',
      description: 'Removes a member from the account.',
      operationId: 'removeMember',
    },
  })
  .get('/v1/audiences/:audience_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAudienceParams,
    query: V1Model.getAudienceQuery,
    response: { 200: 'Audience' },
    detail: {
      tags: ['Audiences'],
      summary: 'Get an audience',
      description: 'Retrieve an audience by its key in a given environment.',
      operationId: 'getAudience',
    },
  })
  .put('/v1/audiences/:audience_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertAudienceParams,
    query: V1Model.upsertAudienceQuery,
    body: V1Model.upsertAudienceBody,
    response: { 200: V1Model.upsertAudienceResponse200 },
    detail: {
      tags: ['Audiences'],
      summary: 'Upsert an audience',
      description:
        'Updates an audience of a given key, or creates a new one if it does not yet exist.',
      operationId: 'upsertAudience',
    },
  })
  .delete('/v1/audiences/:audience_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveAudienceParams,
    query: V1Model.archiveAudienceQuery,
    response: { 200: V1Model.archiveAudienceResponse200 },
    detail: {
      tags: ['Audiences'],
      summary: 'Archive an audience',
      description: 'Archives a given audience across all environments.',
      operationId: 'archiveAudience',
    },
  })
  .get('/v1/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listWebhooksQuery,
    response: { 200: V1Model.listWebhooksResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'Returns a paginated list of outbound webhooks for a given environment.',
      operationId: 'listWebhooks',
    },
  })
  .post('/v1/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createWebhookQuery,
    body: V1Model.createWebhookBody,
    response: { 200: V1Model.createWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description:
        'Creates a new outbound webhook in the given environment. The response includes\nthe `secret_key` which is only revealed at creation time.\n',
      operationId: 'createWebhook',
    },
  })
  .put('/v1/partials/:partial_key/discard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.discardPartialChangesParams,
    query: V1Model.discardPartialChangesQuery,
    response: { 200: V1Model.discardPartialChangesResponse200 },
    detail: {
      tags: ['Partials'],
      summary: "Discard a partial's uncommitted changes",
      description:
        "Discards the uncommitted changes to a partial in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the partial unchanged when it has no uncommitted changes. Returns a 422 when the\npartial has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardPartialChanges',
    },
  })
  .get('/v1/preference_center', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPreferenceCenterQuery,
    response: { 200: V1Model.getPreferenceCenterResponse200 },
    detail: {
      tags: ['Preference center'],
      summary: 'Get preference center configuration',
      description: 'Returns the preference center configuration for the given environment.',
      operationId: 'getPreferenceCenter',
    },
  })
  .put('/v1/preference_center', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.upsertPreferenceCenterQuery,
    body: V1Model.upsertPreferenceCenterBody,
    response: { 200: V1Model.upsertPreferenceCenterResponse200 },
    detail: {
      tags: ['Preference center'],
      summary: 'Upsert preference center configuration',
      description:
        'Creates or updates the preference center configuration for the given environment.',
      operationId: 'upsertPreferenceCenter',
    },
  })
  .put('/v1/commits/:id/revert', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.revertCommitParams,
    query: V1Model.revertCommitQuery,
    response: { 200: V1Model.revertCommitResponse200 },
    detail: {
      tags: ['Commits'],
      summary: 'Revert a commit',
      description:
        'Reverts a commit in the given environment. Creates and commits a new version of the\nresource that matches its version before the commit, and returns that new commit.\nUncommitted changes to the resource are discarded.\n\nMost resources can only be reverted in the development environment or a branch, unless\nwrites are allowed in every environment.\n',
      operationId: 'revertCommit',
    },
  })
  .get('/v1/commits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listCommitsQuery,
    response: { 200: V1Model.listCommitsResponse200 },
    detail: {
      tags: ['Commits'],
      summary: 'List commits',
      description:
        'Returns a paginated list of commits in a given environment. The commits are ordered from most recent first.',
      operationId: 'listCommits',
    },
  })
  .put('/v1/commits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.commitAllChangesQuery,
    response: { 200: V1Model.commitAllChangesResponse200 },
    detail: {
      tags: ['Commits'],
      summary: 'Commit all changes',
      description:
        'Commit all changes across all resources in the given environment. When writes\nare limited to development, this endpoint accepts the development environment.\n',
      operationId: 'commitAllChanges',
    },
  })
  .post('/v1/headless_accounts/claim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HeadlessAccountClaimRequest',
    response: {
      200: 'HeadlessAccountClaim',
      403: V1Model.claimHeadlessAccountResponse403,
      409: V1Model.claimHeadlessAccountResponse409,
      410: V1Model.claimHeadlessAccountResponse410,
      422: V1Model.claimHeadlessAccountResponse422,
      429: V1Model.claimHeadlessAccountResponse429,
      503: V1Model.claimHeadlessAccountResponse503,
    },
    detail: {
      tags: ['Headless accounts'],
      summary: 'Start claiming a headless account',
      description:
        "Starts handing the account to a person. Returns a link and a six-digit code for the agent to show that person. They open the link, sign in with the email given here, and type the code to become the account's owner. The service token keeps working afterwards. Starting a new claim replaces the previous link and code.",
      operationId: 'claimHeadlessAccount',
    },
  })
  .get('/v1/warehouses/:warehouse_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWarehouseParams,
    query: V1Model.getWarehouseQuery,
    response: { 200: 'Warehouse' },
    detail: {
      tags: ['Warehouses'],
      summary: 'Get a warehouse',
      description: 'Retrieve a warehouse by its key.',
      operationId: 'getWarehouse',
    },
  })
  .get('/v1/billing/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BillingSummary', 429: V1Model.getBillingSummaryResponse429 },
    detail: {
      tags: ['Accounts'],
      summary: 'Get billing summary',
      description:
        'Returns a snapshot of the current draft invoice for the account, including amount due, plan, per-metric usage, and remaining credit blocks.',
      operationId: 'getBillingSummary',
    },
  })
  .get('/v1/warehouse_syncs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listWarehouseSyncsQuery,
    response: { 200: V1Model.listWarehouseSyncsResponse200 },
    detail: {
      tags: ['Warehouse syncs'],
      summary: 'List warehouse syncs',
      description: 'Returns a paginated list of warehouse syncs for the given environment.',
      operationId: 'listWarehouseSyncs',
    },
  })
  .get('/v1/schemas/:item_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSchemaParams,
    query: V1Model.getSchemaQuery,
    response: { 200: V1Model.getSchemaResponse200 },
    detail: {
      tags: ['Schemas'],
      summary: 'Get an item schema',
      description:
        'Retrieve the configuration for an item schema (`user`, `tenant`, or `object`) in a given environment, including all of its configured properties.',
      operationId: 'getSchema',
    },
  })
  .put('/v1/schemas/:item_type', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertSchemaParams,
    query: V1Model.upsertSchemaQuery,
    body: V1Model.upsertSchemaBody,
    response: { 200: V1Model.upsertSchemaResponse200 },
    detail: {
      tags: ['Schemas'],
      summary: 'Upsert item schema properties',
      description:
        "Applies changes for the item schema properties in the request. Omitted properties are left unchanged; hide a property with `visible: false` rather than removing it. The required permissions depend on what changes: changing a property's display settings (`visible`/`description`) requires `item_schemas:manage`; changing a property's type or example, or adding a property, requires `item_schemas:edit`. Adding a property that is already hidden or already has a description requires both.",
      operationId: 'upsertSchema',
    },
  })
  .put('/v1/broadcasts/:broadcast_key/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelBroadcastParams,
    query: V1Model.cancelBroadcastQuery,
    response: { 200: V1Model.cancelBroadcastResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Cancel a scheduled broadcast',
      description:
        'Cancels sending a scheduled broadcast. The broadcast will return to draft status.\n',
      operationId: 'cancelBroadcast',
    },
  })
  .get('/v1/reusable_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listReusableRequestsQuery,
    response: { 200: V1Model.listReusableRequestsResponse200 },
    detail: {
      tags: ['Reusable requests'],
      summary: 'List reusable requests',
      description: 'Returns a paginated list of reusable requests for an environment.',
      operationId: 'listReusableRequests',
    },
  })
  .get('/v1/environments/:environment_slug/defaults', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEnvironmentDefaultsParams,
    response: { 200: 'EnvironmentDefaults' },
    detail: {
      tags: ['Environments'],
      summary: 'Get environment defaults',
      description:
        'Returns the default settings for an environment. When no defaults have been set, `preference_set` and both timestamps are `null`.',
      operationId: 'getEnvironmentDefaults',
    },
  })
  .put('/v1/environments/:environment_slug/defaults', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertEnvironmentDefaultsParams,
    body: 'UpsertEnvironmentDefaultsRequest',
    response: { 200: 'EnvironmentDefaults' },
    detail: {
      tags: ['Environments'],
      summary: 'Upsert environment defaults',
      description:
        'Creates or replaces the default settings for an environment. The change applies to the environment immediately, including production. It is not committed or promoted, and concurrent writes are last-write-wins. The `preference_set` replaces any existing set in full, and `null` clears it.',
      operationId: 'upsertEnvironmentDefaults',
    },
  })
  .get('/v1/branches', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listBranchesQuery,
    response: { 200: V1Model.listBranchesResponse200 },
    detail: {
      tags: ['Branches'],
      summary: 'List branches',
      description:
        'Returns a paginated list of branches. The branches will be returned in order of their last commit time (newest first).',
      operationId: 'listBranches',
    },
  })
  .put('/v1/partials/:partial_key/unarchive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchivePartialParams,
    query: V1Model.unarchivePartialQuery,
    response: { 200: V1Model.unarchivePartialResponse200 },
    detail: {
      tags: ['Partials'],
      summary: 'Unarchive a partial',
      description:
        "Restores an archived partial by its original key, with every copy archived alongside it in\nother environments. The token needs the `partials:manage` permission in every environment\nthat holds a copy of the archived partial.\n\nWhen the key was archived more than once, the most recent archive in the environment is\nrestored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\npartial uses the key.\n",
      operationId: 'unarchivePartial',
    },
  })
  .get('/v1/reusable_requests/:reusable_request_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReusableRequestParams,
    query: V1Model.getReusableRequestQuery,
    response: { 200: 'ReusableRequest' },
    detail: {
      tags: ['Reusable requests'],
      summary: 'Get a reusable request',
      description: 'Retrieves a reusable request by its key.',
      operationId: 'getReusableRequest',
    },
  })
  .put('/v1/reusable_requests/:reusable_request_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertReusableRequestParams,
    query: V1Model.upsertReusableRequestQuery,
    body: V1Model.upsertReusableRequestBody,
    response: { 200: V1Model.upsertReusableRequestResponse200 },
    detail: {
      tags: ['Reusable requests'],
      summary: 'Upsert a reusable request',
      description:
        "Updates a reusable request of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertReusableRequest',
    },
  })
  .delete('/v1/reusable_requests/:reusable_request_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveReusableRequestParams,
    query: V1Model.archiveReusableRequestQuery,
    response: { 200: V1Model.archiveReusableRequestResponse200 },
    detail: {
      tags: ['Reusable requests'],
      summary: 'Archive a reusable request',
      description: 'Archives a reusable request by key across all environments.',
      operationId: 'archiveReusableRequest',
    },
  })
  .get('/v1/preference_categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceCategoriesResponse' },
    detail: {
      tags: ['Preference categories'],
      summary: 'List preference categories',
      description:
        "Returns all preference categories in the project's catalog, ordered by name. Preference categories are project-scoped and not tied to an environment.",
      operationId: 'listPreferenceCategories',
    },
  })
  .get('/v1/audit_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAuditLogsQuery,
    response: { 200: V1Model.listAuditLogsResponse200 },
    detail: {
      tags: ['Audit logs'],
      summary: 'List audit logs',
      description:
        "Returns a paginated list of audit log entries for the current account, across every environment and branch, including account-level entries that have no environment. Entries are ordered from most recent first.\n\nThe list includes user-visible changes and environment merges. Commits are returned by the commits endpoint. Entries outside the account's data retention window are omitted.\n",
      operationId: 'listAuditLogs',
    },
  })
  .get('/v1/email_layouts/:email_layout_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEmailLayoutParams,
    query: V1Model.getEmailLayoutQuery,
    response: { 200: 'EmailLayout' },
    detail: {
      tags: ['Email layouts'],
      summary: 'Get email layout',
      description: 'Retrieve an email layout by its key, in a given environment.',
      operationId: 'getEmailLayout',
    },
  })
  .put('/v1/email_layouts/:email_layout_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertEmailLayoutParams,
    query: V1Model.upsertEmailLayoutQuery,
    body: V1Model.upsertEmailLayoutBody,
    response: { 200: V1Model.upsertEmailLayoutResponse200 },
    detail: {
      tags: ['Email layouts'],
      summary: 'Upsert email layout',
      description:
        "Updates an email layout, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertEmailLayout',
    },
  })
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.attachGoalParams,
      query: V1Model.attachGoalQuery,
      body: V1Model.attachGoalBody,
      response: { 200: V1Model.attachGoalResponse200 },
      detail: {
        tags: ['Goals'],
        summary: 'Attach a goal',
        description:
          "Attaches the goal to a workflow, guide, or broadcast in the given environment, or updates its attribution window. The attachment goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Workflows and guides must have been committed in the environment, and broadcasts must not have been sent. A resource holds one goal, so this replaces any other goal attached to it.",
        operationId: 'attachGoal',
      },
    },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.detachGoalParams,
      query: V1Model.detachGoalQuery,
      response: { 200: V1Model.detachGoalResponse200 },
      detail: {
        tags: ['Goals'],
        summary: 'Detach a goal',
        description:
          "Detaches the goal from a workflow, guide, or broadcast in the given environment. The change goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Returns 404 when the goal isn't attached to the resource.",
        operationId: 'detachGoal',
      },
    },
  )
  .put('/v1/broadcasts/:broadcast_key/run', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.runBroadcastParams,
    query: V1Model.runBroadcastQuery,
    body: 'BroadcastRunRequest',
    response: { 200: 'BroadcastRunResponse' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Run a broadcast',
      description:
        'Runs the current version of a broadcast for the provided recipient without publishing the broadcast.',
      operationId: 'runBroadcast',
    },
  })
  .post('/v1/partials/preview', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.previewPartialQuery,
    body: 'PreviewPartialRequest',
    response: { 200: 'PreviewPartialResponse' },
    detail: {
      tags: ['Partials'],
      summary: 'Preview a partial',
      description:
        'Renders a partial in isolation, without requiring the partial to be persisted in Knock.\n\nUseful for iterating on a partial locally and seeing how it renders against\nsample data.\n',
      operationId: 'previewPartial',
    },
  })
  .post('/v1/assets/uploads', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetUploadRequest',
    response: { 201: 'AssetUpload' },
    detail: {
      tags: ['Assets'],
      summary: 'Request an asset upload',
      description:
        'Returns a time-limited URL for uploading an asset file. PUT the file bytes to upload_url with Content-Type and Content-Length from this response, then create the asset with the returned key. This request does not store an asset. Assets are account-wide and do not require an environment parameter.',
      operationId: 'requestAssetUpload',
    },
  })
  .get('/v1/warehouses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listWarehousesQuery,
    response: { 200: V1Model.listWarehousesResponse200 },
    detail: {
      tags: ['Warehouses'],
      summary: 'List warehouses',
      description:
        "Returns a paginated list of the project's warehouses. Warehouses are shared by every environment.",
      operationId: 'listWarehouses',
    },
  })
  .put('/v1/email_layouts/:email_layout_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateEmailLayoutParams,
    query: V1Model.validateEmailLayoutQuery,
    body: V1Model.validateEmailLayoutBody,
    response: { 200: V1Model.validateEmailLayoutResponse200 },
    detail: {
      tags: ['Email layouts'],
      summary: 'Validate email layout',
      description:
        'Validates an email layout payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateEmailLayout',
    },
  })
  .put('/v1/reusable_requests/:reusable_request_key/unarchive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveReusableRequestParams,
    query: V1Model.unarchiveReusableRequestQuery,
    response: { 200: V1Model.unarchiveReusableRequestResponse200 },
    detail: {
      tags: ['Reusable requests'],
      summary: 'Unarchive a reusable request',
      description:
        "Unarchives a reusable request by key, with every copy archived alongside it in other\nenvironments.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live reusable request\nuses the key.\n",
      operationId: 'unarchiveReusableRequest',
    },
  })
  .get('/v1/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listMembersQuery,
    response: { 200: V1Model.listMembersResponse200 },
    detail: {
      tags: ['Members'],
      summary: 'List members',
      description:
        'Returns a paginated list of members for the current account. Optionally filter by role.',
      operationId: 'listMembers',
    },
  })
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.previewWorkflowTemplateParams,
      query: V1Model.previewWorkflowTemplateQuery,
      body: 'PreviewWorkflowTemplateRequest',
      response: { 200: 'PreviewWorkflowTemplateResponse' },
      detail: {
        tags: ['Workflows'],
        summary: 'Preview a workflow template',
        description: 'Generates a rendered template for a given channel step in a workflow.',
        operationId: 'previewWorkflowTemplate',
      },
    },
  )
  .put('/v1/translations/:locale_code/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateTranslationParams,
    query: V1Model.validateTranslationQuery,
    body: V1Model.validateTranslationBody,
    response: { 200: V1Model.validateTranslationResponse200 },
    detail: {
      tags: ['Translations'],
      summary: 'Validate translation',
      description:
        'Validates a translation payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateTranslation',
    },
  })
  .get('/v1/warehouse_syncs/:warehouse_sync_key/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listWarehouseSyncRunsParams,
    query: V1Model.listWarehouseSyncRunsQuery,
    response: { 200: V1Model.listWarehouseSyncRunsResponse200 },
    detail: {
      tags: ['Warehouse syncs'],
      summary: 'List warehouse sync runs',
      description: 'Returns the most recent runs of a warehouse sync, newest first.',
      operationId: 'listWarehouseSyncRuns',
    },
  })
  .put('/v1/preference_categories/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertPreferenceCategoryParams,
    response: { 200: V1Model.upsertPreferenceCategoryResponse200 },
    detail: {
      tags: ['Preference categories'],
      summary: 'Upsert a preference category',
      description:
        'Creates a preference category by name. If a non-archived category with the same name already exists, returns the existing category.',
      operationId: 'upsertPreferenceCategory',
    },
  })
  .delete('/v1/preference_categories/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePreferenceCategoryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Preference categories'],
      summary: 'Delete a preference category',
      description: 'Archives a preference category by name.',
      operationId: 'deletePreferenceCategory',
    },
  })
  .put('/v1/branches/:branch_slug/rebase', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.rebaseBranchParams,
    query: V1Model.rebaseBranchQuery,
    response: { 200: 'Branch' },
    detail: {
      tags: ['Branches'],
      summary: 'Rebase a branch',
      description:
        'Rebases a branch onto the development environment, bringing in new and updated resources while preserving commits made on the branch.',
      operationId: 'rebaseBranch',
    },
  })
  .get('/v1/broadcasts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listBroadcastsQuery,
    response: { 200: V1Model.listBroadcastsResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'List broadcasts',
      description:
        'Returns a paginated list of broadcasts available in a given environment. The broadcasts are returned ordered by creation time (newest first).',
      operationId: 'listBroadcasts',
    },
  })
  .get('/v1/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listWorkflowsQuery,
    response: { 200: V1Model.listWorkflowsResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflows',
      description:
        'Returns a paginated list of workflows available in a given environment. The workflows are returned alphabetically by `key`.',
      operationId: 'listWorkflows',
    },
  })
  .put('/v1/workflows/:workflow_key/discard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.discardWorkflowChangesParams,
    query: V1Model.discardWorkflowChangesQuery,
    response: { 200: V1Model.discardWorkflowChangesResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: "Discard a workflow's uncommitted changes",
      description:
        "Discards the uncommitted changes to a workflow in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the workflow unchanged when it has no uncommitted changes. Returns a 422 when the\nworkflow has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardWorkflowChanges',
    },
  })
  .put('/v1/guides/:guide_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateGuideParams,
    query: V1Model.validateGuideQuery,
    body: V1Model.validateGuideBody,
    response: { 200: V1Model.validateGuideResponse200 },
    detail: {
      tags: ['Guides'],
      summary: 'Validate a guide',
      description:
        'Validates a guide payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateGuide',
    },
  })
  .put('/v1/workflows/:workflow_key/run', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.runWorkflowParams,
    query: V1Model.runWorkflowQuery,
    body: 'RunWorkflowRequest',
    response: { 200: 'RunWorkflowResponse' },
    detail: {
      tags: ['Workflows'],
      summary: 'Run a workflow',
      description:
        'Runs the latest version of a committed workflow in a given environment using the params provided.',
      operationId: 'runWorkflow',
    },
  })
  .put('/v1/broadcasts/:broadcast_key/send', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sendBroadcastParams,
    query: V1Model.sendBroadcastQuery,
    body: 'BroadcastSendRequest',
    response: { 200: V1Model.sendBroadcastResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Send a broadcast',
      description: 'Sends a broadcast immediately or schedules it to send at a future time.\n',
      operationId: 'sendBroadcast',
    },
  })
  .put('/v1/guides/:guide_key/discard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.discardGuideChangesParams,
    query: V1Model.discardGuideChangesQuery,
    response: { 200: V1Model.discardGuideChangesResponse200 },
    detail: {
      tags: ['Guides'],
      summary: "Discard a guide's uncommitted changes",
      description:
        "Discards the uncommitted changes to a guide in a given environment, returning it to its last\ncommitted version. Other environments aren't changed.\n\nReturns the guide unchanged when it has no uncommitted changes. Returns a 422 when the guide\nhas never been committed, or can't be changed in the environment.\n",
      operationId: 'discardGuideChanges',
    },
  })
  .put('/v1/broadcasts/:broadcast_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateBroadcastParams,
    query: V1Model.validateBroadcastQuery,
    body: V1Model.validateBroadcastBody,
    response: { 200: V1Model.validateBroadcastResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Validate a broadcast',
      description: 'Validates a broadcast payload without persisting it.\n',
      operationId: 'validateBroadcast',
    },
  })
  .put('/v1/guides/:guide_key/unarchive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveGuideParams,
    query: V1Model.unarchiveGuideQuery,
    response: { 200: V1Model.unarchiveGuideResponse200 },
    detail: {
      tags: ['Guides'],
      summary: 'Unarchive a guide',
      description:
        "Unarchives the newest archive of a guide by key, with every copy archived alongside it in\nother environments. Each restored copy comes back inactive.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live guide uses the\nkey.\n",
      operationId: 'unarchiveGuide',
    },
  })
  .put('/v1/schemas/:item_type/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateSchemaParams,
    query: V1Model.validateSchemaQuery,
    body: V1Model.validateSchemaBody,
    response: { 200: V1Model.validateSchemaResponse200 },
    detail: {
      tags: ['Schemas'],
      summary: "Validate an item schema's configuration",
      description:
        'Checks an item schema configuration payload and reports which permissions it would require, without saving any changes.',
      operationId: 'validateSchema',
    },
  })
  .get('/v1/channel_groups/:channel_group_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getChannelGroupParams,
    response: { 200: 'ChannelGroup' },
    detail: {
      tags: ['Channel Groups'],
      summary: 'Get a channel group',
      description: 'Get a channel group by its key.',
      operationId: 'getChannelGroup',
    },
  })
  .put('/v1/channel_groups/:channel_group_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertChannelGroupParams,
    body: V1Model.upsertChannelGroupBody,
    response: { 200: V1Model.upsertChannelGroupResponse200 },
    detail: {
      tags: ['Channel Groups'],
      summary: 'Upsert a channel group',
      description:
        'Creates or updates a channel group by key. Channel groups are account-wide, so a change takes\neffect immediately in every environment, without a commit.\n\nWhen `operator` is `any` and the group has more than one rule, every rule except the last must\nbe an `if` or `unless` rule. Returns a 422 when an `always` rule comes before the last rule.\n',
      operationId: 'upsertChannelGroup',
    },
  })
  .delete('/v1/channel_groups/:channel_group_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteChannelGroupParams,
    response: { 204: t.Void(), 422: V1Model.deleteChannelGroupResponse422 },
    detail: {
      tags: ['Channel Groups'],
      summary: 'Delete a channel group',
      description:
        "Archives (soft deletes) a channel group by key. Channel groups are account-wide, so this\ndeletes the group in every environment.\n\nReturns a 422 with the code `channel_group_in_use` while a workflow that isn't archived, or a\nbroadcast that hasn't been sent, targets the group in any environment or branch. Knock checks\nboth a workflow's saved changes and its published version. Deleting a group frees its key, so\nupserting the same key afterward creates a new channel group.\n",
      operationId: 'deleteChannelGroup',
    },
  })
  .get('/v1/sources/:key/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSourceEventsParams,
    query: V1Model.listSourceEventsQuery,
    response: { 200: 'SourceEventsResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'List source events',
      description: 'Returns known unique events received by a source in the requested environment.',
      operationId: 'listSourceEvents',
    },
  })
  .put('/v1/warehouse_syncs/:warehouse_sync_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateWarehouseSyncParams,
    query: V1Model.validateWarehouseSyncQuery,
    body: V1Model.validateWarehouseSyncBody,
    response: { 200: V1Model.validateWarehouseSyncResponse200 },
    detail: {
      tags: ['Warehouse syncs'],
      summary: 'Validate a warehouse sync',
      description:
        'Checks a warehouse sync payload the way an upsert would, without saving it. Returns the payload as sent.',
      operationId: 'validateWarehouseSync',
    },
  })
  .get('/v1/source_providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SourceProvidersResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'List source providers',
      description: 'Returns the source provider templates available for creating sources.',
      operationId: 'listSourceProviders',
    },
  })
  .put('/v1/audiences/:audience_key/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.validateAudienceParams,
    query: V1Model.validateAudienceQuery,
    body: V1Model.validateAudienceBody,
    response: { 200: V1Model.validateAudienceResponse200 },
    detail: {
      tags: ['Audiences'],
      summary: 'Validate an audience',
      description: 'Validates an audience payload without persisting it.',
      operationId: 'validateAudience',
    },
  })
  .get('/v1/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TagsResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'List tags',
      description:
        "Returns all tags in the project's catalog, ordered by name. Tags are project-scoped and not tied to an environment.",
      operationId: 'listTags',
    },
  })
  .put('/v1/preference_center/reset', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.resetPreferenceCenterQuery,
    response: { 200: V1Model.resetPreferenceCenterResponse200 },
    detail: {
      tags: ['Preference center'],
      summary: 'Reset preference center configuration to default',
      description:
        'Resets the preference center configuration for the given environment to the built-in default content. The `enabled` flag is preserved.',
      operationId: 'resetPreferenceCenter',
    },
  })
  .post('/v1/api_keys/exchange', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.exchangeForApiKeyQuery,
    response: { 200: V1Model.exchangeForApiKeyResponse200 },
    detail: {
      tags: ['API keys'],
      summary: 'Exchange for API key',
      description:
        "Given an authenticated service token, exchanges it for an API key that can be used to make requests to the public API. Returns the environment's secret key by default. Pass `type=public` to get its public key instead, for client-side integrations.",
      operationId: 'exchangeForApiKey',
    },
  })
  .get('/v1/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWebhookParams,
    query: V1Model.getWebhookQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      description: 'Retrieves a single outbound webhook by its ID.',
      operationId: 'getWebhook',
    },
  })
  .put('/v1/webhooks/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateWebhookParams,
    query: V1Model.updateWebhookQuery,
    body: V1Model.updateWebhookBody,
    response: { 200: V1Model.updateWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description: 'Updates an existing outbound webhook.',
      operationId: 'updateWebhook',
    },
  })
  .delete('/v1/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveWebhookParams,
    query: V1Model.archiveWebhookQuery,
    response: { 200: V1Model.archiveWebhookResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Archive a webhook',
      description: 'Archives an outbound webhook.',
      operationId: 'archiveWebhook',
    },
  })
  .get('/v1/warehouse_syncs/:warehouse_sync_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWarehouseSyncParams,
    query: V1Model.getWarehouseSyncQuery,
    response: { 200: 'WarehouseSync' },
    detail: {
      tags: ['Warehouse syncs'],
      summary: 'Get a warehouse sync',
      description: 'Retrieve a warehouse sync by its key in a given environment.',
      operationId: 'getWarehouseSync',
    },
  })
  .put('/v1/warehouse_syncs/:warehouse_sync_key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertWarehouseSyncParams,
    query: V1Model.upsertWarehouseSyncQuery,
    body: V1Model.upsertWarehouseSyncBody,
    response: { 200: V1Model.upsertWarehouseSyncResponse200 },
    detail: {
      tags: ['Warehouse syncs'],
      summary: 'Upsert a warehouse sync',
      description:
        'Creates a warehouse sync, or saves a new draft of it if it exists. Fields left out keep their current values. Pass `commit=true` to publish the draft. A draft that fails to publish stays saved.',
      operationId: 'upsertWarehouseSync',
    },
  })
  .post('/v1/goals/:goal_key/clone', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloneGoalParams,
    query: V1Model.cloneGoalQuery,
    body: V1Model.cloneGoalBody,
    response: { 200: V1Model.cloneGoalResponse200 },
    detail: {
      tags: ['Goals'],
      summary: 'Clone a goal',
      description: 'Clones a goal into a destination environment.',
      operationId: 'cloneGoal',
    },
  })
  .put('/v1/workflows/:workflow_key/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateWorkflowParams,
    query: V1Model.activateWorkflowQuery,
    body: V1Model.activateWorkflowBody,
    response: { 200: V1Model.activateWorkflowResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'Activate a workflow',
      description:
        'Activates (or deactivates) a workflow in a given environment. Read more in the [docs](https://docs.knock.app/concepts/workflows#workflow-status).\n\nNote: This immediately enables or disables a workflow in a given environment without needing to go through environment promotion.\n',
      operationId: 'activateWorkflow',
    },
  })
  .get('/v1/channels/:channel_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getChannelParams,
    response: { 200: 'Channel' },
    detail: {
      tags: ['Channels'],
      summary: 'Get a channel',
      description:
        'Returns a channel with all environment-specific settings. Secret values in provider settings are obfuscated unless they are Liquid templates (e.g., `{{ vars.api_key }}`).',
      operationId: 'getChannel',
    },
  })
  .get('/v1/email_layouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listEmailLayoutsQuery,
    response: { 200: V1Model.listEmailLayoutsResponse200 },
    detail: {
      tags: ['Email layouts'],
      summary: 'List email layouts',
      description: 'Returns a paginated list of email layouts available in a given environment.',
      operationId: 'listEmailLayouts',
    },
  })
  .get('/v1/source_providers/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSourceProviderParams,
    query: V1Model.getSourceProviderQuery,
    response: { 200: 'SourceProviderResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'Get a source provider',
      description: 'Returns a source provider template available for creating sources.',
      operationId: 'getSourceProvider',
    },
  })
  .get('/v1/branches/:branch_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBranchParams,
    query: V1Model.getBranchQuery,
    response: { 200: 'Branch' },
    detail: {
      tags: ['Branches'],
      summary: 'Get a branch',
      description: 'Returns a single branch by the `branch_slug`.',
      operationId: 'getBranch',
    },
  })
  .post('/v1/branches/:branch_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.createBranchParams,
    query: V1Model.createBranchQuery,
    response: { 201: 'Branch' },
    detail: {
      tags: ['Branches'],
      summary: 'Create a branch',
      description: 'Creates a new branch off of the development environment with the given slug.',
      operationId: 'createBranch',
    },
  })
  .delete('/v1/branches/:branch_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteBranchParams,
    query: V1Model.deleteBranchQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Branches'],
      summary: 'Delete a branch',
      description: 'Deletes a branch by the `branch_slug`.',
      operationId: 'deleteBranch',
    },
  })
  .get('/v1/sources/:key/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSourceLogsParams,
    query: V1Model.listSourceLogsQuery,
    response: { 200: 'SourceLogsResponse' },
    detail: {
      tags: ['Sources'],
      summary: 'List source logs',
      description:
        'Returns event logs received by a source in the requested environment. Supports filtering by date/time, event, and log ID.',
      operationId: 'listSourceLogs',
    },
  })
  .get('/v1/goals/:goal_key/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listGoalAttachmentsParams,
    query: V1Model.listGoalAttachmentsQuery,
    response: { 200: V1Model.listGoalAttachmentsResponse200 },
    detail: {
      tags: ['Goals'],
      summary: "List a goal's attachments",
      description:
        'Returns the workflows, guides, and broadcasts the goal is attached to in the given environment.',
      operationId: 'listGoalAttachments',
    },
  })
