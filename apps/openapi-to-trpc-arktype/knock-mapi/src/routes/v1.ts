import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetCreateRequestSchema,
  AssetSchema,
  AssetUploadRequestSchema,
  AssetUploadSchema,
  AudienceRequestSchema,
  AudienceSchema,
  AuditLogSchema,
  BillingSummarySchema,
  BranchSchema,
  BroadcastRequestSchema,
  BroadcastRunResponseSchema,
  BroadcastSchema,
  ChannelGroupRequestSchema,
  ChannelGroupSchema,
  ChannelProviderSchema,
  ChannelProvidersResponseSchema,
  ChannelSchema,
  ChatTemplateSchema,
  CloneGoalRequestSchema,
  CommitSchema,
  CreateEnvironmentRequestSchema,
  EmailLayoutRequestSchema,
  EmailLayoutSchema,
  EmailTemplateSchema,
  EnvironmentDefaultsPreferenceSetSchema,
  EnvironmentDefaultsSchema,
  EnvironmentSchema,
  FeedbackRequestSchema,
  FeedbackSchema,
  GoalAttachmentRequestSchema,
  GoalRequestSchema,
  GoalResourceAttachmentSchema,
  GoalSchema,
  GuideActivationParamsSchema,
  GuideRequestSchema,
  GuideSchema,
  HeadlessAccountChallengeSchema,
  HeadlessAccountClaimRequestSchema,
  HeadlessAccountClaimSchema,
  HeadlessAccountCreateRequestSchema,
  HeadlessAccountSchema,
  HeadlessAccountStatusSchema,
  InAppFeedTemplateSchema,
  InlineIdentifyUserRequestSchema,
  ItemSchemaSchema,
  MemberSchema,
  MessageTypeRequestSchema,
  MessageTypeSchema,
  PageInfoSchema,
  PartialRequestSchema,
  PartialSchema,
  PreferenceCategoriesResponseSchema,
  PreferenceCategorySchema,
  PreviewEmailLayoutResponseSchema,
  PreviewPartialResponseSchema,
  PreviewTemplateResponseSchema,
  PreviewWorkflowTemplateResponseSchema,
  PromoteGroupSchema,
  PushTemplateSchema,
  RecipientReferenceSchema,
  ReusableRequestRequestSchema,
  ReusableRequestSchema,
  RunWorkflowResponseSchema,
  ShowWorkflowResponseSchema,
  SmsTemplateSchema,
  SourceEventsResponseSchema,
  SourceLogsResponseSchema,
  SourceProviderResponseSchema,
  SourceProvidersResponseSchema,
  SourceRehearseResponseSchema,
  SourceRequestSchema,
  SourceSchema,
  SourceStatusResponseSchema,
  SourcesResponseSchema,
  TagRequestSchema,
  TagSchema,
  TagsResponseSchema,
  TranslationRequestSchema,
  TranslationSchema,
  VariableSchema,
  WarehouseSchema,
  WarehouseSyncRequestSchema,
  WarehouseSyncRunSchema,
  WarehouseSyncSchema,
  WebhookRequestSchema,
  WebhookSchema,
  WhoamiResponseSchema,
  WorkflowRequestSchema,
  WorkflowSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1VariablesKey: t.procedure
    .input(type({ key: 'string' }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1VariablesKey: t.procedure
    .input(
      type({
        key: 'string',
        'description?': type('string | null').describe(
          'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
        ),
        'environment_values?': type({ '[string]': 'string | null' }).describe(
          'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
        ),
        type: type("'public' | 'secret'").describe(
          'The type of the variable. Required, and it cannot be changed after the variable is created.',
        ),
        'value?': type('string | null').describe(
          'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
        ),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VariablesKey: t.procedure
    .input(type({ key: 'string', 'environment?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Goals: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
        'annotate?': 'boolean',
      }),
    )
    .output(
      type({
        entries: type(GoalSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Goal. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowKey: t.procedure
    .input(
      type({
        workflow_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(ShowWorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKey: t.procedure
    .input(
      type({
        workflow_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        workflow: WorkflowRequestSchema,
      }),
    )
    .output(
      type({ workflow: WorkflowSchema }).describe(
        'Wraps the Workflow response under the `workflow` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsWorkflowKey: t.procedure
    .input(type({ workflow_key: 'string', 'environment?': 'string' }))
    .output(
      type({
        result: type('string').describe('The result of the archive operation.'),
        workflow: WorkflowSchema,
      }).describe('The response from archiving a workflow.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CommitsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyStatus: t.procedure
    .input(type({ key: 'string', 'environment?': 'string' }))
    .output(SourceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyValidate: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        partial_key: 'string',
        partial: PartialRequestSchema,
      }),
    )
    .output(
      type({ partial: PartialSchema }).describe(
        'Wraps the Partial response under the `partial` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelProviders: t.procedure.output(ChannelProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Whoami: t.procedure.output(WhoamiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Sources: t.procedure
    .input(
      type({
        'environment?': 'string',
        'include?': "'environment_settings'[]",
        'annotate?': 'boolean',
      }),
    )
    .output(SourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailLayoutsPreview: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'actor?': type(RecipientReferenceSchema)
          .or('unknown | null')
          .describe('The actor to reference in the preview.'),
        'data?': type('unknown').describe('The data to pass to the layout for rendering.'),
        email_layout: EmailLayoutRequestSchema,
        recipient: RecipientReferenceSchema,
        'tenant?': type('string | null').describe(
          'The tenant to associate with the preview. Must not contain whitespace.',
        ),
        'workflow?': type(
          type({
            'categories?': type('string[] | null').describe('Workflow categories.'),
            key: type('string').describe('The workflow key.'),
          }),
        )
          .or('null')
          .describe(
            'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          ),
      }),
    )
    .output(PreviewEmailLayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyValidate: t.procedure
    .input(
      type({
        workflow_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        workflow: WorkflowRequestSchema,
      }),
    )
    .output(
      type({ workflow: WorkflowSchema }).describe(
        'Wraps the Workflow response under the `workflow` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessageTypes: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(MessageTypeSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of MessageType. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GoalsGoalKey: t.procedure
    .input(
      type({
        goal_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
      }),
    )
    .output(GoalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        goal_key: 'string',
        'annotate?': 'boolean',
        goal: GoalRequestSchema,
      }),
    )
    .output(type({ goal: GoalSchema }).describe('Wraps the Goal response under the `goal` key.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GoalsGoalKey: t.procedure
    .input(type({ goal_key: 'string', 'environment?': 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving a goal.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Environments: t.procedure
    .input(type({ 'after?': 'string', 'before?': 'string', 'limit?': 'number.integer' }))
    .output(
      type({
        entries: type(EnvironmentSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of Environment. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Environments: t.procedure
    .input(CreateEnvironmentRequestSchema)
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(type({ asset_id: 'string.uuid' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving an asset.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(type({ 'after?': 'string', 'before?': 'string', 'limit?': 'number.integer' }))
    .output(
      type({
        entries: type(AssetSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Asset. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Assets: t.procedure
    .input(AssetCreateRequestSchema)
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BroadcastsBroadcastKey: t.procedure
    .input(
      type({
        broadcast_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(BroadcastSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKey: t.procedure
    .input(
      type({
        broadcast_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        broadcast: BroadcastRequestSchema,
      }),
    )
    .output(
      type({ broadcast: BroadcastSchema }).describe(
        'Wraps the Broadcast response under the `broadcast` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BroadcastsBroadcastKey: t.procedure
    .input(type({ broadcast_key: 'string', 'environment?': 'string', 'branch?': 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving a broadcast.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Feedback: t.procedure
    .input(FeedbackRequestSchema)
    .output(
      type({ feedback: FeedbackSchema }).describe(
        'Wraps the Feedback response under the `feedback` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TemplatesPreview: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'actor?': type(RecipientReferenceSchema)
          .or('unknown | null')
          .describe('The actor to reference in the preview.'),
        channel_type: type("'email' | 'sms' | 'push' | 'chat' | 'in_app_feed'").describe(
          'The channel type of the template to preview.',
        ),
        'data?': type('unknown').describe('The data to pass to the template for rendering.'),
        'layout?': type(
          type({
            'html_content?': type('string | null').describe(
              'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
            ),
            'key?': type('string | null').describe('The key of an existing email layout to use.'),
            'text_content?': type('string | null').describe('Inline text content for the layout.'),
          }),
        )
          .or('null')
          .describe(
            'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
          ),
        recipient: RecipientReferenceSchema,
        template: type(
          type(type(type(EmailTemplateSchema).or(SmsTemplateSchema)).or(PushTemplateSchema)).or(
            ChatTemplateSchema,
          ),
        )
          .or(InAppFeedTemplateSchema)
          .describe('The template content to preview. Structure depends on channel_type.'),
        'tenant?': type('string | null').describe(
          'The tenant to associate with the preview. Must not contain whitespace.',
        ),
        'workflow?': type(
          type({
            'categories?': type('string[] | null').describe('Workflow categories.'),
            'commercial?': type('boolean | null').describe(
              'Whether the workflow is marked as commercial messaging.',
            ),
            key: type('string').describe('The workflow key.'),
            'override_preferences?': type('boolean | null').describe(
              'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
            ),
          }),
        )
          .or('null')
          .describe(
            'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          ),
      }),
    )
    .output(PreviewTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyActivate: t.procedure
    .input(
      type({
        guide_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        body: GuideActivationParamsSchema,
      }),
    )
    .output(
      type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKeyDiscard: t.procedure
    .input(type({ audience_key: 'string', 'environment?': 'string' }))
    .output(
      type({ audience: AudienceSchema }).describe(
        'Wraps the Audience response under the `audience` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsPromote: t.procedure
    .input(
      type({
        to_environment: 'string',
        'branch?': 'string',
        'resource_type?': type(
          "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
        ).or(
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ).array(),
        ),
        'resource_id?': 'string',
      }),
    )
    .output(
      type({
        promote_group: type(PromoteGroupSchema)
          .or('null')
          .describe('A summary of the promote, or null if there were no changes to promote.'),
        result: type('string').describe('The result of the promote operation.'),
      }).describe('The response from promoting all changes.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeyRun: t.procedure
    .input(type({ warehouse_sync_key: 'string', 'environment?': 'string' }))
    .output(
      type({ warehouse_sync: WarehouseSyncSchema }).describe(
        'Wraps the WarehouseSync response under the `warehouse_sync` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Guides: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(GuideSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Guide. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccounts: t.procedure
    .input(HeadlessAccountCreateRequestSchema)
    .output(HeadlessAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Audiences: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(
      type({
        entries: type(AudienceSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Audience. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccountsChallenge: t.procedure
    .output(HeadlessAccountChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyDiscard: t.procedure
    .input(type({ 'environment?': 'string', 'branch?': 'string', reusable_request_key: 'string' }))
    .output(
      type({ reusable_request: ReusableRequestSchema }).describe(
        'Wraps the ReusableRequest response under the `reusable_request` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Translations: t.procedure
    .input(
      type({
        'locale_code?': 'string',
        'namespace?': 'string',
        'tenant?': 'string',
        'format?': "'json' | 'po'",
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(TranslationSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of Translation. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TranslationsLocaleCode: t.procedure
    .input(
      type({
        locale_code: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'format?': "'json' | 'po'",
        'namespace?': 'string',
        'tenant?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(
      type({ translation: TranslationSchema }).describe(
        'Wraps the Translation response under the `translation` key.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TranslationsLocaleCode: t.procedure
    .input(
      type({
        locale_code: 'string',
        'environment?': 'string',
        'branch?': 'string',
        namespace: 'string',
        'tenant?': 'string',
        'format?': "'json' | 'po'",
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        translation: TranslationRequestSchema,
      }),
    )
    .output(
      type({ translation: TranslationSchema }).describe(
        'Wraps the Translation response under the `translation` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyUnarchive: t.procedure
    .input(type({ broadcast_key: 'string', 'environment?': 'string', 'branch?': 'string' }))
    .output(
      type({ broadcast: BroadcastSchema }).describe(
        'Wraps the Broadcast response under the `broadcast` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKeyValidate: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        goal_key: 'string',
        goal: GoalRequestSchema,
      }),
    )
    .output(type({ goal: GoalSchema }).describe('Wraps the Goal response under the `goal` key.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsName: t.procedure
    .input(type({ name: 'string', tag: TagRequestSchema }))
    .output(type({ tag: TagSchema }).describe('Wraps the Tag response under the `tag` key.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourcesKeyRehearse: t.procedure
    .input(
      type({
        key: 'string',
        'environment?': 'string',
        payload: type('unknown').describe(
          "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
        ),
      }),
    )
    .output(SourceRehearseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Schemas: t.procedure
    .input(type({ 'item_type?': 'string', 'environment?': 'string', 'branch?': 'string' }))
    .output(
      type({
        entries: type(ItemSchemaSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of ItemSchema. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelGroups: t.procedure
    .input(type({ 'after?': 'string', 'before?': 'string', 'limit?': 'number.integer' }))
    .output(
      type({
        entries: type(ChannelGroupSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of ChannelGroup. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PartialsPartialKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        partial_key: 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(PartialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        partial_key: 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        partial: PartialRequestSchema,
      }),
    )
    .output(
      type({ partial: PartialSchema }).describe(
        'Wraps the Partial response under the `partial` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PartialsPartialKey: t.procedure
    .input(type({ 'environment?': 'string', partial_key: 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving a partial.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Variables: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'type?': "'public' | 'secret'",
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(VariableSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Variable. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuidesGuideKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        guide_key: 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(GuideSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        guide_key: 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        guide: GuideRequestSchema,
      }),
    )
    .output(
      type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuidesGuideKey: t.procedure
    .input(type({ 'environment?': 'string', guide_key: 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving a guide.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKey: t.procedure
    .input(type({ key: 'string', 'environment?': 'string', 'annotate?': 'boolean' }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SourcesKey: t.procedure
    .input(
      type({
        key: 'string',
        'environment?': 'string',
        'annotate?': 'boolean',
        source: SourceRequestSchema,
      }),
    )
    .output(
      type({ source: SourceSchema }).describe('Wraps the Source response under the `source` key.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SourcesKey: t.procedure
    .input(type({ key: 'string', 'environment?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyValidate: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        reusable_request_key: 'string',
        reusable_request: ReusableRequestRequestSchema,
      }),
    )
    .output(
      type({ reusable_request: ReusableRequestSchema }).describe(
        'Wraps the ReusableRequest response under the `reusable_request` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsIdPromote: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({ commit: CommitSchema, promote_group: PromoteGroupSchema }).describe(
        'Wraps the Commit response under the `commit` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HeadlessAccountsStatus: t.procedure.output(HeadlessAccountStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1MessageTypesMessageTypeKeyValidate: t.procedure
    .input(
      type({
        message_type_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        message_type: MessageTypeRequestSchema,
      }),
    )
    .output(
      type({ message_type: MessageTypeSchema }).describe(
        'Wraps the MessageType response under the `message_type` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyUnarchive: t.procedure
    .input(type({ workflow_key: 'string', 'environment?': 'string' }))
    .output(
      type({ workflow: WorkflowSchema }).describe(
        'Wraps the Workflow response under the `workflow` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Channels: t.procedure
    .input(
      type({
        'id?': 'string.uuid',
        'include?': "'environment_settings'[]",
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(ChannelSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Channel. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentSlug: t.procedure
    .input(type({ environment_slug: 'string' }))
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentSlug: t.procedure
    .input(
      type({
        environment_slug: 'string',
        'hide_pii_data?': type('boolean').describe(
          'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
        ),
        'label_color?': type('string').describe(
          'A 3- or 6-digit hex color code for the environment label in the dashboard.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
          ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentsEnvironmentSlug: t.procedure
    .input(type({ environment_slug: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Partials: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(PartialSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Partial. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelProvidersProviderId: t.procedure
    .input(type({ provider_id: 'string' }))
    .output(ChannelProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeySettings: t.procedure
    .input(
      type({
        warehouse_sync_key: 'string',
        'environment?': 'string',
        'enabled?': type('boolean').describe('Whether the sync runs on its schedule.'),
        'frequency_minutes?': type('10 | 15 | 60 | 360 | 720 | 1440').describe(
          'How often the sync runs, in minutes.',
        ),
      }),
    )
    .output(
      type({ warehouse_sync: WarehouseSyncSchema }).describe(
        'Wraps the WarehouseSync response under the `warehouse_sync` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessageTypesMessageTypeKey: t.procedure
    .input(
      type({
        message_type_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(MessageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessageTypesMessageTypeKey: t.procedure
    .input(
      type({
        message_type_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        message_type: MessageTypeRequestSchema,
      }),
    )
    .output(
      type({ message_type: MessageTypeSchema }).describe(
        'Wraps the MessageType response under the `message_type` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MembersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MembersId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudiencesAudienceKey: t.procedure
    .input(
      type({
        audience_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(AudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        audience_key: 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        audience: AudienceRequestSchema,
      }),
    )
    .output(
      type({ audience: AudienceSchema }).describe(
        'Wraps the Audience response under the `audience` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesAudienceKey: t.procedure
    .input(type({ audience_key: 'string', 'environment?': 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving an audience.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .input(
      type({
        'environment?': 'string',
        'event_type?': 'string',
        'active?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(WebhookSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Webhook. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure
    .input(type({ 'environment?': 'string', webhook: WebhookRequestSchema }))
    .output(
      type({ webhook: WebhookSchema }).describe(
        'Wraps the Webhook response under the `webhook` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyDiscard: t.procedure
    .input(type({ 'environment?': 'string', 'branch?': 'string', partial_key: 'string' }))
    .output(
      type({ partial: PartialSchema }).describe(
        'Wraps the Partial response under the `partial` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreferenceCenter: t.procedure
    .input(type({ 'environment?': 'string' }))
    .output(
      type({
        'config?': type({}).describe('The preference center configuration document.'),
        'enabled?': type('boolean').describe(
          'Whether the preference center is enabled for recipients.',
        ),
      }).describe('The preference center configuration for a single environment.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PreferenceCenter: t.procedure
    .input(
      type({
        'environment?': 'string',
        config: type({}).describe('The preference center configuration document.'),
        'enabled?': type('boolean').describe(
          'Whether the preference center is enabled for recipients.',
        ),
      }),
    )
    .output(
      type({
        'config?': type({}).describe('The preference center configuration document.'),
        'enabled?': type('boolean').describe(
          'Whether the preference center is enabled for recipients.',
        ),
      }).describe('The preference center configuration for a single environment.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsIdRevert: t.procedure
    .input(type({ id: 'string.uuid', 'environment?': 'string', 'branch?': 'string' }))
    .output(
      type({ commit: CommitSchema }).describe(
        'The response from reverting a commit, with the new commit under `commit`.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Commits: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'promoted?': 'boolean',
        'resource_type?': type(
          "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
        ).or(
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ).array(),
        ),
        'resource_id?': 'string',
        'promote_group_id?': 'string.uuid',
        'promoted_from_environment?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(CommitSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Commit. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Commits: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        'resource_type?': type(
          "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
        ).or(
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ).array(),
        ),
        'resource_id?': 'string',
      }),
    )
    .output(
      type({ result: type('string').describe('The result of the commit operation.') }).describe(
        'The response from committing all changes.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccountsClaim: t.procedure
    .input(HeadlessAccountClaimRequestSchema)
    .output(HeadlessAccountClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehousesWarehouseKey: t.procedure
    .input(type({ warehouse_key: 'string', 'environment?': 'string' }))
    .output(WarehouseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSummary: t.procedure.output(BillingSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WarehouseSyncs: t.procedure
    .input(
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(
      type({
        entries: type(WarehouseSyncSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of WarehouseSync. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SchemasItemType: t.procedure
    .input(
      type({
        item_type: 'string',
        'collection?': 'string',
        'environment?': 'string',
        'branch?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SchemasItemType: t.procedure
    .input(
      type({
        item_type: 'string',
        'collection?': 'string',
        'environment?': 'string',
        'branch?': 'string',
        body: type({}),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyCancel: t.procedure
    .input(type({ broadcast_key: 'string', 'environment?': 'string', 'branch?': 'string' }))
    .output(
      type({ broadcast: BroadcastSchema }).describe(
        'Wraps the Broadcast response under the `broadcast` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReusableRequests: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(ReusableRequestSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of ReusableRequest. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentSlugDefaults: t.procedure
    .input(type({ environment_slug: 'string' }))
    .output(EnvironmentDefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentSlugDefaults: t.procedure
    .input(
      type({ environment_slug: 'string', preference_set: EnvironmentDefaultsPreferenceSetSchema }),
    )
    .output(EnvironmentDefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Branches: t.procedure
    .input(
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(BranchSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Branch. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyUnarchive: t.procedure
    .input(type({ 'environment?': 'string', partial_key: 'string' }))
    .output(
      type({ partial: PartialSchema }).describe(
        'Wraps the Partial response under the `partial` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        reusable_request_key: 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(ReusableRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        reusable_request_key: 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        reusable_request: ReusableRequestRequestSchema,
      }),
    )
    .output(
      type({ reusable_request: ReusableRequestSchema }).describe(
        'Wraps the ReusableRequest response under the `reusable_request` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReusableRequestsReusableRequestKey: t.procedure
    .input(type({ 'environment?': 'string', reusable_request_key: 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving a reusable request.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreferenceCategories: t.procedure.output(PreferenceCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AuditLogs: t.procedure
    .input(
      type({
        'environment?': 'string',
        'action?': 'string | string[]',
        'actor_id?': 'string.uuid | string.uuid[]',
        'resource_type?': type(
          type.enumerated(
            'account',
            'account_user',
            'api_key',
            'asset',
            'audience',
            'broadcast',
            'channel',
            'channel_group',
            'email_layout',
            'environment',
            'environment_defaults',
            'event_action_mapping',
            'external_audience',
            'goal',
            'guide',
            'guide_group',
            'invite',
            'member',
            'message_type',
            'object',
            'partial',
            'permission_group',
            'preference_category',
            'preference_center',
            'preference_center_domain',
            'reusable_request',
            'service_token',
            'signing_key',
            'source',
            'subscription',
            'tag',
            'translation',
            'user',
            'variable',
            'view',
            'webhook',
            'workflow',
          ),
        ).or(
          type(
            type.enumerated(
              'account',
              'account_user',
              'api_key',
              'asset',
              'audience',
              'broadcast',
              'channel',
              'channel_group',
              'email_layout',
              'environment',
              'environment_defaults',
              'event_action_mapping',
              'external_audience',
              'goal',
              'guide',
              'guide_group',
              'invite',
              'member',
              'message_type',
              'object',
              'partial',
              'permission_group',
              'preference_category',
              'preference_center',
              'preference_center_domain',
              'reusable_request',
              'service_token',
              'signing_key',
              'source',
              'subscription',
              'tag',
              'translation',
              'user',
              'variable',
              'view',
              'webhook',
              'workflow',
            ),
          ).array(),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(AuditLogSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of AuditLog. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailLayoutsEmailLayoutKey: t.procedure
    .input(
      type({
        email_layout_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(EmailLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailLayoutsEmailLayoutKey: t.procedure
    .input(
      type({
        email_layout_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'force?': 'boolean',
        'commit?': 'boolean',
        'commit_message?': 'string',
        'allow_empty?': 'boolean',
        email_layout: EmailLayoutRequestSchema,
      }),
    )
    .output(
      type({ email_layout: EmailLayoutSchema }).describe(
        'Wraps the EmailLayout response under the `email_layout` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: t.procedure
    .input(
      type({
        goal_key: 'string',
        resource_type: "'workflow' | 'guide' | 'broadcast'",
        resource_key: 'string',
        'environment?': 'string',
        attachment: GoalAttachmentRequestSchema,
      }),
    )
    .output(
      type({ attachment: GoalResourceAttachmentSchema }).describe(
        'Wraps the GoalResourceAttachment response under the `attachment` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: t.procedure
    .input(
      type({
        goal_key: 'string',
        resource_type: "'workflow' | 'guide' | 'broadcast'",
        resource_key: 'string',
        'environment?': 'string',
      }),
    )
    .output(
      type({ result: type('string').describe('The result of the detach operation.') }).describe(
        'The response from detaching a goal.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyRun: t.procedure
    .input(
      type({
        broadcast_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        recipient: type({
          id: type('string').describe('The ID of the user.'),
          '+': 'reject',
        }).describe('The user to run the broadcast for.'),
        'settings?': type({
          'sandbox_mode?': type('boolean').describe(
            "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
          ),
          'skip_delay?': type('boolean').describe('Whether to skip delay steps during the run.'),
          '+': 'reject',
        }).describe('Settings that control how the broadcast run executes.'),
        'step_id?': type('string.uuid | null').describe(
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        ),
        'tenant?': type('string | null').describe(
          'The tenant to associate the broadcast run with. Must not contain whitespace.',
        ),
      }),
    )
    .output(BroadcastRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PartialsPreview: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'data?': type('unknown').describe(
          'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
        ),
        'layout?': type(
          type({
            'key?': type('string | null').describe('The key of an existing email layout to use.'),
          }),
        )
          .or('null')
          .describe(
            'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
          ),
        partial: PartialRequestSchema,
      }),
    )
    .output(PreviewPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssetsUploads: t.procedure
    .input(AssetUploadRequestSchema)
    .output(AssetUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Warehouses: t.procedure
    .input(
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(WarehouseSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of Warehouse. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailLayoutsEmailLayoutKeyValidate: t.procedure
    .input(
      type({
        email_layout_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        email_layout: EmailLayoutRequestSchema,
      }),
    )
    .output(
      type({ email_layout: EmailLayoutSchema }).describe(
        'Wraps the EmailLayout response under the `email_layout` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyUnarchive: t.procedure
    .input(type({ 'environment?': 'string', reusable_request_key: 'string' }))
    .output(
      type({ reusable_request: ReusableRequestSchema }).describe(
        'Wraps the ReusableRequest response under the `reusable_request` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Members: t.procedure
    .input(
      type({
        'role?': 'string',
        'email?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(MemberSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Member. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate: t.procedure
    .input(
      type({
        workflow_key: 'string',
        step_ref: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'actor?': type(RecipientReferenceSchema)
          .or('unknown | null')
          .describe('The actor to reference in the the workflow run.'),
        'data?': type('unknown').describe(
          'The data to pass to the workflow template for rendering.',
        ),
        recipient: RecipientReferenceSchema,
        'tenant?': type('string | null').describe(
          'The tenant to associate the workflow with. Must not contain whitespace.',
        ),
      }),
    )
    .output(PreviewWorkflowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TranslationsLocaleCodeValidate: t.procedure
    .input(
      type({
        locale_code: 'string',
        'environment?': 'string',
        'branch?': 'string',
        translation: TranslationRequestSchema,
      }),
    )
    .output(
      type({ translation: TranslationSchema }).describe(
        'Wraps the Translation response under the `translation` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncsWarehouseSyncKeyRuns: t.procedure
    .input(type({ warehouse_sync_key: 'string', 'environment?': 'string' }))
    .output(
      type({
        entries: type(WarehouseSyncRunSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PreferenceCategoriesName: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({ preference_category: PreferenceCategorySchema }).describe(
        'Wraps the PreferenceCategory response under the `preference_category` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PreferenceCategoriesName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1BranchesBranchSlugRebase: t.procedure
    .input(type({ 'environment?': 'string', branch_slug: 'string' }))
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Broadcasts: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(
      type({
        entries: type(BroadcastSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of Broadcast. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(
      type({
        entries: type(WorkflowSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe('A paginated list of Workflow. Contains a list of entries and page information.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyDiscard: t.procedure
    .input(type({ workflow_key: 'string', 'environment?': 'string', 'branch?': 'string' }))
    .output(
      type({ workflow: WorkflowSchema }).describe(
        'Wraps the Workflow response under the `workflow` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyValidate: t.procedure
    .input(
      type({
        guide_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        guide: GuideRequestSchema,
      }),
    )
    .output(
      type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyRun: t.procedure
    .input(
      type({
        workflow_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'actor?': type(type(RecipientReferenceSchema).or(InlineIdentifyUserRequestSchema))
          .or('unknown | null')
          .describe('The actor to reference in the the workflow run.'),
        'cancellation_key?': type('string | null').describe('A key to cancel the workflow run.'),
        'data?': type('unknown').describe(
          "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
        ),
        recipients: type(type(RecipientReferenceSchema).or(InlineIdentifyUserRequestSchema))
          .array()
          .describe(
            'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
          ),
        'step_id?': type('string.uuid | null').describe(
          'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
        ),
        'tenant?': type('string').describe(
          'The tenant to associate the workflow run with. Must not contain whitespace.',
        ),
      }),
    )
    .output(RunWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeySend: t.procedure
    .input(
      type({
        broadcast_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        'send_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
        ),
      }),
    )
    .output(
      type({ broadcast: BroadcastSchema }).describe(
        'Wraps the Broadcast response under the `broadcast` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyDiscard: t.procedure
    .input(type({ 'environment?': 'string', 'branch?': 'string', guide_key: 'string' }))
    .output(
      type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyValidate: t.procedure
    .input(
      type({
        broadcast_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        broadcast: BroadcastRequestSchema,
      }),
    )
    .output(
      type({ broadcast: BroadcastSchema }).describe(
        'Wraps the Broadcast response under the `broadcast` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyUnarchive: t.procedure
    .input(type({ 'environment?': 'string', guide_key: 'string' }))
    .output(
      type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SchemasItemTypeValidate: t.procedure
    .input(
      type({
        item_type: 'string',
        'collection?': 'string',
        'environment?': 'string',
        'branch?': 'string',
        body: type({}),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelGroupsChannelGroupKey: t.procedure
    .input(type({ channel_group_key: 'string' }))
    .output(ChannelGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ChannelGroupsChannelGroupKey: t.procedure
    .input(type({ channel_group_key: 'string', channel_group: ChannelGroupRequestSchema }))
    .output(
      type({ channel_group: ChannelGroupSchema }).describe(
        'Wraps the ChannelGroup response under the `channel_group` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ChannelGroupsChannelGroupKey: t.procedure
    .input(type({ channel_group_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyEvents: t.procedure
    .input(type({ key: 'string', 'environment?': 'string' }))
    .output(SourceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeyValidate: t.procedure
    .input(
      type({
        warehouse_sync_key: 'string',
        'environment?': 'string',
        warehouse_sync: WarehouseSyncRequestSchema,
      }),
    )
    .output(
      type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
        'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceProviders: t.procedure.output(SourceProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AudiencesAudienceKeyValidate: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        audience_key: 'string',
        audience: AudienceRequestSchema,
      }),
    )
    .output(
      type({ audience: AudienceSchema }).describe(
        'Wraps the Audience response under the `audience` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tags: t.procedure.output(TagsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PreferenceCenterReset: t.procedure
    .input(type({ 'environment?': 'string' }))
    .output(
      type({
        'config?': type({}).describe('The preference center configuration document.'),
        'enabled?': type('boolean').describe(
          'Whether the preference center is enabled for recipients.',
        ),
      }).describe('The preference center configuration for a single environment.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiKeysExchange: t.procedure
    .input(type({ 'environment?': 'string', 'type?': "'secret' | 'public'" }))
    .output(
      type({
        api_key: type('string').describe(
          'The API key exchanged from the service token, of the requested `type`.',
        ),
      }).describe('Returns an API key that can be used to make requests to the public API.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksId: t.procedure
    .input(type({ id: 'string.uuid', 'environment?': 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WebhooksId: t.procedure
    .input(type({ id: 'string.uuid', 'environment?': 'string', webhook: WebhookRequestSchema }))
    .output(
      type({ webhook: WebhookSchema }).describe(
        'Wraps the Webhook response under the `webhook` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksId: t.procedure
    .input(type({ id: 'string.uuid', 'environment?': 'string' }))
    .output(
      type({ result: type('string').describe('The result of the archive operation.') }).describe(
        'The response from archiving a webhook.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncsWarehouseSyncKey: t.procedure
    .input(
      type({
        warehouse_sync_key: 'string',
        'environment?': 'string',
        'hide_uncommitted_changes?': 'boolean',
      }),
    )
    .output(WarehouseSyncSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKey: t.procedure
    .input(
      type({
        warehouse_sync_key: 'string',
        'environment?': 'string',
        'commit?': 'boolean',
        'commit_message?': 'string',
        warehouse_sync: WarehouseSyncRequestSchema,
      }),
    )
    .output(
      type({ warehouse_sync: WarehouseSyncSchema }).describe(
        'Wraps the WarehouseSync response under the `warehouse_sync` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GoalsGoalKeyClone: t.procedure
    .input(type({ 'environment?': 'string', goal_key: 'string', clone: CloneGoalRequestSchema }))
    .output(type({ goal: GoalSchema }).describe('Wraps the Goal response under the `goal` key.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyActivate: t.procedure
    .input(
      type({
        workflow_key: 'string',
        'environment?': 'string',
        'branch?': 'string',
        status: type('boolean').describe(
          'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
        ),
      }),
    )
    .output(
      type({ workflow: WorkflowSchema }).describe(
        'Wraps the Workflow response under the `workflow` key.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelsChannelKey: t.procedure
    .input(type({ channel_key: 'string' }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailLayouts: t.procedure
    .input(
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': 'boolean',
        'hide_uncommitted_changes?': 'boolean',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        entries: type(EmailLayoutSchema).array().describe('A list of entries.'),
        page_info: PageInfoSchema,
      }).describe(
        'A paginated list of EmailLayout. Contains a list of entries and page information.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceProvidersKey: t.procedure
    .input(
      type({
        key: 'string',
        'include?': type(
          "'branding' | 'default_action_mappings' | 'example_payloads' | 'preprocessing_script' | 'static_fields'",
        ).array(),
      }),
    )
    .output(SourceProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BranchesBranchSlug: t.procedure
    .input(type({ 'environment?': 'string', branch_slug: 'string' }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchSlug: t.procedure
    .input(type({ 'environment?': 'string', branch_slug: 'string' }))
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BranchesBranchSlug: t.procedure
    .input(type({ 'environment?': 'string', branch_slug: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyLogs: t.procedure
    .input(
      type({
        key: 'string',
        'environment?': 'string',
        'date?': 'string',
        'starting_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ending_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event?': 'string',
        'id?': 'string',
        'include?': "'actions'[]",
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(SourceLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GoalsGoalKeyAttachments: t.procedure
    .input(type({ goal_key: 'string', 'environment?': 'string' }))
    .output(
      type({
        attachments: type(GoalResourceAttachmentSchema)
          .array()
          .describe("The goal's attachments in the environment."),
      }).describe("The goal's attachments in the environment."),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
