import { Hono } from 'hono'
import {
  getV1VariablesKeyHandler,
  putV1VariablesKeyHandler,
  deleteV1VariablesKeyHandler,
  getV1GoalsHandler,
  getV1WorkflowsWorkflowKeyHandler,
  putV1WorkflowsWorkflowKeyHandler,
  deleteV1WorkflowsWorkflowKeyHandler,
  getV1CommitsIdHandler,
  getV1SourcesKeyStatusHandler,
  putV1PartialsPartialKeyValidateHandler,
  getV1ChannelProvidersHandler,
  getV1WhoamiHandler,
  getV1SourcesHandler,
  postV1EmailLayoutsPreviewHandler,
  putV1WorkflowsWorkflowKeyValidateHandler,
  getV1MessageTypesHandler,
  getV1GoalsGoalKeyHandler,
  putV1GoalsGoalKeyHandler,
  deleteV1GoalsGoalKeyHandler,
  getV1EnvironmentsHandler,
  postV1EnvironmentsHandler,
  deleteV1AssetsAssetIdHandler,
  getV1AssetsHandler,
  postV1AssetsHandler,
  getV1BroadcastsBroadcastKeyHandler,
  putV1BroadcastsBroadcastKeyHandler,
  deleteV1BroadcastsBroadcastKeyHandler,
  postV1FeedbackHandler,
  postV1TemplatesPreviewHandler,
  putV1GuidesGuideKeyActivateHandler,
  putV1AudiencesAudienceKeyDiscardHandler,
  putV1CommitsPromoteHandler,
  putV1WarehouseSyncsWarehouseSyncKeyRunHandler,
  getV1GuidesHandler,
  postV1HeadlessAccountsHandler,
  getV1AudiencesHandler,
  postV1HeadlessAccountsChallengeHandler,
  putV1ReusableRequestsReusableRequestKeyDiscardHandler,
  getV1TranslationsHandler,
  getV1TranslationsLocaleCodeHandler,
  putV1TranslationsLocaleCodeHandler,
  putV1BroadcastsBroadcastKeyUnarchiveHandler,
  putV1GoalsGoalKeyValidateHandler,
  putV1TagsNameHandler,
  deleteV1TagsNameHandler,
  postV1SourcesKeyRehearseHandler,
  getV1SchemasHandler,
  getV1ChannelGroupsHandler,
  getV1PartialsPartialKeyHandler,
  putV1PartialsPartialKeyHandler,
  deleteV1PartialsPartialKeyHandler,
  getV1VariablesHandler,
  getV1GuidesGuideKeyHandler,
  putV1GuidesGuideKeyHandler,
  deleteV1GuidesGuideKeyHandler,
  getV1SourcesKeyHandler,
  putV1SourcesKeyHandler,
  deleteV1SourcesKeyHandler,
  putV1ReusableRequestsReusableRequestKeyValidateHandler,
  putV1CommitsIdPromoteHandler,
  getV1HeadlessAccountsStatusHandler,
  putV1MessageTypesMessageTypeKeyValidateHandler,
  putV1WorkflowsWorkflowKeyUnarchiveHandler,
  getV1ChannelsHandler,
  getV1EnvironmentsEnvironmentSlugHandler,
  putV1EnvironmentsEnvironmentSlugHandler,
  deleteV1EnvironmentsEnvironmentSlugHandler,
  getV1PartialsHandler,
  getV1ChannelProvidersProviderIdHandler,
  putV1WarehouseSyncsWarehouseSyncKeySettingsHandler,
  getV1MessageTypesMessageTypeKeyHandler,
  putV1MessageTypesMessageTypeKeyHandler,
  getV1MembersIdHandler,
  deleteV1MembersIdHandler,
  getV1AudiencesAudienceKeyHandler,
  putV1AudiencesAudienceKeyHandler,
  deleteV1AudiencesAudienceKeyHandler,
  getV1WebhooksHandler,
  postV1WebhooksHandler,
  putV1PartialsPartialKeyDiscardHandler,
  getV1PreferenceCenterHandler,
  putV1PreferenceCenterHandler,
  putV1CommitsIdRevertHandler,
  getV1CommitsHandler,
  putV1CommitsHandler,
  postV1HeadlessAccountsClaimHandler,
  getV1WarehousesWarehouseKeyHandler,
  getV1BillingSummaryHandler,
  getV1WarehouseSyncsHandler,
  getV1SchemasItemTypeHandler,
  putV1SchemasItemTypeHandler,
  putV1BroadcastsBroadcastKeyCancelHandler,
  getV1ReusableRequestsHandler,
  getV1EnvironmentsEnvironmentSlugDefaultsHandler,
  putV1EnvironmentsEnvironmentSlugDefaultsHandler,
  getV1BranchesHandler,
  putV1PartialsPartialKeyUnarchiveHandler,
  getV1ReusableRequestsReusableRequestKeyHandler,
  putV1ReusableRequestsReusableRequestKeyHandler,
  deleteV1ReusableRequestsReusableRequestKeyHandler,
  getV1PreferenceCategoriesHandler,
  getV1AuditLogsHandler,
  getV1EmailLayoutsEmailLayoutKeyHandler,
  putV1EmailLayoutsEmailLayoutKeyHandler,
  putV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler,
  deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler,
  putV1BroadcastsBroadcastKeyRunHandler,
  postV1PartialsPreviewHandler,
  postV1AssetsUploadsHandler,
  getV1WarehousesHandler,
  putV1EmailLayoutsEmailLayoutKeyValidateHandler,
  putV1ReusableRequestsReusableRequestKeyUnarchiveHandler,
  getV1MembersHandler,
  postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateHandler,
  putV1TranslationsLocaleCodeValidateHandler,
  getV1WarehouseSyncsWarehouseSyncKeyRunsHandler,
  putV1PreferenceCategoriesNameHandler,
  deleteV1PreferenceCategoriesNameHandler,
  putV1BranchesBranchSlugRebaseHandler,
  getV1BroadcastsHandler,
  getV1WorkflowsHandler,
  putV1WorkflowsWorkflowKeyDiscardHandler,
  putV1GuidesGuideKeyValidateHandler,
  putV1WorkflowsWorkflowKeyRunHandler,
  putV1BroadcastsBroadcastKeySendHandler,
  putV1GuidesGuideKeyDiscardHandler,
  putV1BroadcastsBroadcastKeyValidateHandler,
  putV1GuidesGuideKeyUnarchiveHandler,
  putV1SchemasItemTypeValidateHandler,
  getV1ChannelGroupsChannelGroupKeyHandler,
  putV1ChannelGroupsChannelGroupKeyHandler,
  deleteV1ChannelGroupsChannelGroupKeyHandler,
  getV1SourcesKeyEventsHandler,
  putV1WarehouseSyncsWarehouseSyncKeyValidateHandler,
  getV1SourceProvidersHandler,
  putV1AudiencesAudienceKeyValidateHandler,
  getV1TagsHandler,
  putV1PreferenceCenterResetHandler,
  postV1ApiKeysExchangeHandler,
  getV1WebhooksIdHandler,
  putV1WebhooksIdHandler,
  deleteV1WebhooksIdHandler,
  getV1WarehouseSyncsWarehouseSyncKeyHandler,
  putV1WarehouseSyncsWarehouseSyncKeyHandler,
  postV1GoalsGoalKeyCloneHandler,
  putV1WorkflowsWorkflowKeyActivateHandler,
  getV1ChannelsChannelKeyHandler,
  getV1EmailLayoutsHandler,
  getV1SourceProvidersKeyHandler,
  getV1BranchesBranchSlugHandler,
  postV1BranchesBranchSlugHandler,
  deleteV1BranchesBranchSlugHandler,
  getV1SourcesKeyLogsHandler,
  getV1GoalsGoalKeyAttachmentsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/variables/:key',
    getV1VariablesKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/variables/:key',
    putV1VariablesKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/variables/:key',
    deleteV1VariablesKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/goals',
    getV1GoalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows/:workflow_key',
    getV1WorkflowsWorkflowKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_key',
    putV1WorkflowsWorkflowKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workflows/:workflow_key',
    deleteV1WorkflowsWorkflowKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/commits/:id',
    getV1CommitsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources/:key/status',
    getV1SourcesKeyStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/partials/:partial_key/validate',
    putV1PartialsPartialKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/channel_providers',
    getV1ChannelProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/whoami',
    getV1WhoamiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources',
    getV1SourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email_layouts/preview',
    postV1EmailLayoutsPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    putV1WorkflowsWorkflowKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/message_types',
    getV1MessageTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/goals/:goal_key',
    getV1GoalsGoalKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/goals/:goal_key',
    putV1GoalsGoalKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/goals/:goal_key',
    deleteV1GoalsGoalKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environments',
    getV1EnvironmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/environments',
    postV1EnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/assets/:asset_id',
    deleteV1AssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets',
    getV1AssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/assets',
    postV1AssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/broadcasts/:broadcast_key',
    getV1BroadcastsBroadcastKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    putV1BroadcastsBroadcastKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    deleteV1BroadcastsBroadcastKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/feedback',
    postV1FeedbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/preview',
    postV1TemplatesPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/guides/:guide_key/activate',
    putV1GuidesGuideKeyActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    putV1AudiencesAudienceKeyDiscardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/commits/promote',
    putV1CommitsPromoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    putV1WarehouseSyncsWarehouseSyncKeyRunHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/guides',
    getV1GuidesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/headless_accounts',
    postV1HeadlessAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audiences',
    getV1AudiencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/headless_accounts/challenge',
    postV1HeadlessAccountsChallengeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    putV1ReusableRequestsReusableRequestKeyDiscardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/translations',
    getV1TranslationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/translations/:locale_code',
    getV1TranslationsLocaleCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/translations/:locale_code',
    putV1TranslationsLocaleCodeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    putV1BroadcastsBroadcastKeyUnarchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/goals/:goal_key/validate',
    putV1GoalsGoalKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/tags/:name',
    putV1TagsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:name',
    deleteV1TagsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sources/:key/rehearse',
    postV1SourcesKeyRehearseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/schemas',
    getV1SchemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/channel_groups',
    getV1ChannelGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/partials/:partial_key',
    getV1PartialsPartialKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/partials/:partial_key',
    putV1PartialsPartialKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/partials/:partial_key',
    deleteV1PartialsPartialKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/variables',
    getV1VariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/guides/:guide_key',
    getV1GuidesGuideKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/guides/:guide_key',
    putV1GuidesGuideKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/guides/:guide_key',
    deleteV1GuidesGuideKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources/:key',
    getV1SourcesKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sources/:key',
    putV1SourcesKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sources/:key',
    deleteV1SourcesKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    putV1ReusableRequestsReusableRequestKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/commits/:id/promote',
    putV1CommitsIdPromoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/headless_accounts/status',
    getV1HeadlessAccountsStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/message_types/:message_type_key/validate',
    putV1MessageTypesMessageTypeKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    putV1WorkflowsWorkflowKeyUnarchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/channels',
    getV1ChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environments/:environment_slug',
    getV1EnvironmentsEnvironmentSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/environments/:environment_slug',
    putV1EnvironmentsEnvironmentSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/environments/:environment_slug',
    deleteV1EnvironmentsEnvironmentSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/partials',
    getV1PartialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/channel_providers/:provider_id',
    getV1ChannelProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    putV1WarehouseSyncsWarehouseSyncKeySettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/message_types/:message_type_key',
    getV1MessageTypesMessageTypeKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/message_types/:message_type_key',
    putV1MessageTypesMessageTypeKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/members/:id',
    getV1MembersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/members/:id',
    deleteV1MembersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audiences/:audience_key',
    getV1AudiencesAudienceKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/audiences/:audience_key',
    putV1AudiencesAudienceKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/audiences/:audience_key',
    deleteV1AudiencesAudienceKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks',
    getV1WebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks',
    postV1WebhooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/partials/:partial_key/discard',
    putV1PartialsPartialKeyDiscardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/preference_center',
    getV1PreferenceCenterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/preference_center',
    putV1PreferenceCenterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/commits/:id/revert',
    putV1CommitsIdRevertHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/commits',
    getV1CommitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/commits',
    putV1CommitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/headless_accounts/claim',
    postV1HeadlessAccountsClaimHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouses/:warehouse_key',
    getV1WarehousesWarehouseKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/summary',
    getV1BillingSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouse_syncs',
    getV1WarehouseSyncsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/schemas/:item_type',
    getV1SchemasItemTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/schemas/:item_type',
    putV1SchemasItemTypeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    putV1BroadcastsBroadcastKeyCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reusable_requests',
    getV1ReusableRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    getV1EnvironmentsEnvironmentSlugDefaultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    putV1EnvironmentsEnvironmentSlugDefaultsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/branches',
    getV1BranchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    putV1PartialsPartialKeyUnarchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    getV1ReusableRequestsReusableRequestKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    putV1ReusableRequestsReusableRequestKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    deleteV1ReusableRequestsReusableRequestKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/preference_categories',
    getV1PreferenceCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audit_logs',
    getV1AuditLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    getV1EmailLayoutsEmailLayoutKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    putV1EmailLayoutsEmailLayoutKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    putV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    putV1BroadcastsBroadcastKeyRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partials/preview',
    postV1PartialsPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/assets/uploads',
    postV1AssetsUploadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouses',
    getV1WarehousesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    putV1EmailLayoutsEmailLayoutKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    putV1ReusableRequestsReusableRequestKeyUnarchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/members',
    getV1MembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/translations/:locale_code/validate',
    putV1TranslationsLocaleCodeValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    getV1WarehouseSyncsWarehouseSyncKeyRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/preference_categories/:name',
    putV1PreferenceCategoriesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/preference_categories/:name',
    deleteV1PreferenceCategoriesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    putV1BranchesBranchSlugRebaseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/broadcasts',
    getV1BroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflows',
    getV1WorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    putV1WorkflowsWorkflowKeyDiscardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/guides/:guide_key/validate',
    putV1GuidesGuideKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    putV1WorkflowsWorkflowKeyRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    putV1BroadcastsBroadcastKeySendHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/guides/:guide_key/discard',
    putV1GuidesGuideKeyDiscardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    putV1BroadcastsBroadcastKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    putV1GuidesGuideKeyUnarchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/schemas/:item_type/validate',
    putV1SchemasItemTypeValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    getV1ChannelGroupsChannelGroupKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    putV1ChannelGroupsChannelGroupKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    deleteV1ChannelGroupsChannelGroupKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources/:key/events',
    getV1SourcesKeyEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    putV1WarehouseSyncsWarehouseSyncKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/source_providers',
    getV1SourceProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/audiences/:audience_key/validate',
    putV1AudiencesAudienceKeyValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags',
    getV1TagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/preference_center/reset',
    putV1PreferenceCenterResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api_keys/exchange',
    postV1ApiKeysExchangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks/:id',
    getV1WebhooksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/webhooks/:id',
    putV1WebhooksIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/webhooks/:id',
    deleteV1WebhooksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    getV1WarehouseSyncsWarehouseSyncKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    putV1WarehouseSyncsWarehouseSyncKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/goals/:goal_key/clone',
    postV1GoalsGoalKeyCloneHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    putV1WorkflowsWorkflowKeyActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/channels/:channel_key',
    getV1ChannelsChannelKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email_layouts',
    getV1EmailLayoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/source_providers/:key',
    getV1SourceProvidersKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/branches/:branch_slug',
    getV1BranchesBranchSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/branches/:branch_slug',
    postV1BranchesBranchSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/branches/:branch_slug',
    deleteV1BranchesBranchSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources/:key/logs',
    getV1SourcesKeyLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    getV1GoalsGoalKeyAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
