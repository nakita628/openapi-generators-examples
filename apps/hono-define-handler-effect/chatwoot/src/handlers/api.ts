import { Hono } from 'hono'
import {
  getApiV1AccountsAccountIdHandler,
  patchApiV1AccountsAccountIdHandler,
  getApiV1AccountsAccountIdAuditLogsHandler,
  getApiV1AccountsAccountIdAgentBotsHandler,
  postApiV1AccountsAccountIdAgentBotsHandler,
  getApiV1AccountsAccountIdAgentBotsIdHandler,
  deleteApiV1AccountsAccountIdAgentBotsIdHandler,
  patchApiV1AccountsAccountIdAgentBotsIdHandler,
  getApiV1AccountsAccountIdAgentsHandler,
  postApiV1AccountsAccountIdAgentsHandler,
  deleteApiV1AccountsAccountIdAgentsIdHandler,
  patchApiV1AccountsAccountIdAgentsIdHandler,
  getApiV1AccountsAccountIdCannedResponsesHandler,
  postApiV1AccountsAccountIdCannedResponsesHandler,
  deleteApiV1AccountsAccountIdCannedResponsesIdHandler,
  patchApiV1AccountsAccountIdCannedResponsesIdHandler,
  getApiV1AccountsAccountIdCustomAttributeDefinitionsHandler,
  postApiV1AccountsAccountIdCustomAttributeDefinitionsHandler,
  getApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler,
  deleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler,
  patchApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler,
  getApiV1AccountsAccountIdContactsHandler,
  postApiV1AccountsAccountIdContactsHandler,
  getApiV1AccountsAccountIdContactsIdHandler,
  putApiV1AccountsAccountIdContactsIdHandler,
  deleteApiV1AccountsAccountIdContactsIdHandler,
  getApiV1AccountsAccountIdContactsIdConversationsHandler,
  getApiV1AccountsAccountIdContactsIdLabelsHandler,
  postApiV1AccountsAccountIdContactsIdLabelsHandler,
  getApiV1AccountsAccountIdContactsSearchHandler,
  postApiV1AccountsAccountIdContactsFilterHandler,
  postApiV1AccountsAccountIdContactsIdContactInboxesHandler,
  getApiV1AccountsAccountIdContactsIdContactableInboxesHandler,
  postApiV1AccountsAccountIdDataExportsHandler,
  postApiV1AccountsAccountIdActionsContactMergeHandler,
  getApiV1AccountsAccountIdAutomationRulesHandler,
  postApiV1AccountsAccountIdAutomationRulesHandler,
  getApiV1AccountsAccountIdAutomationRulesIdHandler,
  deleteApiV1AccountsAccountIdAutomationRulesIdHandler,
  patchApiV1AccountsAccountIdAutomationRulesIdHandler,
  getApiV1AccountsAccountIdPortalsHandler,
  postApiV1AccountsAccountIdPortalsHandler,
  getApiV1AccountsAccountIdPortalsPortalSlugHandler,
  patchApiV1AccountsAccountIdPortalsPortalSlugHandler,
  postApiV1AccountsAccountIdPortalsPortalSlugCategoriesHandler,
  postApiV1AccountsAccountIdPortalsPortalSlugArticlesHandler,
  getApiV1AccountsAccountIdConversationsMetaHandler,
  getApiV1AccountsAccountIdConversationsHandler,
  postApiV1AccountsAccountIdConversationsHandler,
  postApiV1AccountsAccountIdConversationsFilterHandler,
  getApiV1AccountsAccountIdConversationsConversationIdHandler,
  patchApiV1AccountsAccountIdConversationsConversationIdHandler,
  postApiV1AccountsAccountIdConversationsConversationIdToggleStatusHandler,
  postApiV1AccountsAccountIdConversationsConversationIdTogglePriorityHandler,
  postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusHandler,
  postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenHandler,
  postApiV1AccountsAccountIdConversationsConversationIdCustomAttributesHandler,
  postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesHandler,
  postApiV1AccountsAccountIdConversationsConversationIdAssignmentsHandler,
  getApiV1AccountsAccountIdConversationsConversationIdLabelsHandler,
  postApiV1AccountsAccountIdConversationsConversationIdLabelsHandler,
  getApiV1AccountsAccountIdConversationsConversationIdReportingEventsHandler,
  getApiV1AccountsAccountIdBrandedEmailLayoutHandler,
  patchApiV1AccountsAccountIdBrandedEmailLayoutHandler,
  getApiV1AccountsAccountIdInboxesHandler,
  postApiV1AccountsAccountIdInboxesHandler,
  getApiV1AccountsAccountIdInboxesIdHandler,
  patchApiV1AccountsAccountIdInboxesIdHandler,
  getApiV1AccountsAccountIdInboxesIdMessageTemplatesHandler,
  getApiV1AccountsAccountIdInboxesIdAgentBotHandler,
  postApiV1AccountsAccountIdInboxesIdSetAgentBotHandler,
  getApiV1AccountsAccountIdInboxMembersInboxIdHandler,
  postApiV1AccountsAccountIdInboxMembersHandler,
  deleteApiV1AccountsAccountIdInboxMembersHandler,
  patchApiV1AccountsAccountIdInboxMembersHandler,
  getApiV1AccountsAccountIdLabelsHandler,
  postApiV1AccountsAccountIdLabelsHandler,
  getApiV1AccountsAccountIdLabelsIdHandler,
  deleteApiV1AccountsAccountIdLabelsIdHandler,
  patchApiV1AccountsAccountIdLabelsIdHandler,
  getApiV1AccountsAccountIdConversationsConversationIdMessagesHandler,
  postApiV1AccountsAccountIdConversationsConversationIdMessagesHandler,
  deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler,
  patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler,
  getApiV1AccountsAccountIdIntegrationsAppsHandler,
  postApiV1AccountsAccountIdIntegrationsHooksHandler,
  deleteApiV1AccountsAccountIdIntegrationsHooksHookIdHandler,
  patchApiV1AccountsAccountIdIntegrationsHooksHookIdHandler,
  getApiV1ProfileHandler,
  putApiV1ProfileHandler,
  getApiV1AccountsAccountIdTeamsHandler,
  postApiV1AccountsAccountIdTeamsHandler,
  getApiV1AccountsAccountIdTeamsTeamIdHandler,
  deleteApiV1AccountsAccountIdTeamsTeamIdHandler,
  patchApiV1AccountsAccountIdTeamsTeamIdHandler,
  getApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler,
  postApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler,
  deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler,
  patchApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler,
  getApiV1AccountsAccountIdCustomFiltersHandler,
  postApiV1AccountsAccountIdCustomFiltersHandler,
  getApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler,
  deleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler,
  patchApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler,
  getApiV1AccountsAccountIdWebhooksHandler,
  postApiV1AccountsAccountIdWebhooksHandler,
  deleteApiV1AccountsAccountIdWebhooksWebhookIdHandler,
  patchApiV1AccountsAccountIdWebhooksWebhookIdHandler,
  getApiV1AccountsAccountIdReportingEventsHandler,
  getApiV2AccountsAccountIdReportsHandler,
  getApiV2AccountsAccountIdReportsSummaryHandler,
  getApiV2AccountsAccountIdReportsConversationsHandler,
  getApiV2AccountsAccountIdReportsConversationsIndexHandler,
  getApiV2AccountsAccountIdSummaryReportsChannelHandler,
  getApiV2AccountsAccountIdSummaryReportsInboxHandler,
  getApiV2AccountsAccountIdSummaryReportsAgentHandler,
  getApiV2AccountsAccountIdSummaryReportsTeamHandler,
  getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionHandler,
  getApiV2AccountsAccountIdReportsInboxLabelMatrixHandler,
  getApiV2AccountsAccountIdReportsOutgoingMessagesCountHandler,
  getApiV1AccountsAccountIdCampaignsHandler,
  postApiV1AccountsAccountIdCampaignsHandler,
  getApiV1AccountsAccountIdCampaignsIdHandler,
  deleteApiV1AccountsAccountIdCampaignsIdHandler,
  patchApiV1AccountsAccountIdCampaignsIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/accounts/:account_id',
    getApiV1AccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id',
    patchApiV1AccountsAccountIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/audit_logs',
    getApiV1AccountsAccountIdAuditLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/agent_bots',
    getApiV1AccountsAccountIdAgentBotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/agent_bots',
    postApiV1AccountsAccountIdAgentBotsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/agent_bots/:id',
    getApiV1AccountsAccountIdAgentBotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/agent_bots/:id',
    deleteApiV1AccountsAccountIdAgentBotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/agent_bots/:id',
    patchApiV1AccountsAccountIdAgentBotsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/agents',
    getApiV1AccountsAccountIdAgentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/agents',
    postApiV1AccountsAccountIdAgentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/agents/:id',
    deleteApiV1AccountsAccountIdAgentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/agents/:id',
    patchApiV1AccountsAccountIdAgentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/canned_responses',
    getApiV1AccountsAccountIdCannedResponsesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/canned_responses',
    postApiV1AccountsAccountIdCannedResponsesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/canned_responses/:id',
    deleteApiV1AccountsAccountIdCannedResponsesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/canned_responses/:id',
    patchApiV1AccountsAccountIdCannedResponsesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/custom_attribute_definitions',
    getApiV1AccountsAccountIdCustomAttributeDefinitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/custom_attribute_definitions',
    postApiV1AccountsAccountIdCustomAttributeDefinitionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    getApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    deleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    patchApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/accounts/:account_id/contacts',
    getApiV1AccountsAccountIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/contacts',
    postApiV1AccountsAccountIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id',
    getApiV1AccountsAccountIdContactsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/accounts/:account_id/contacts/:id',
    putApiV1AccountsAccountIdContactsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/contacts/:id',
    deleteApiV1AccountsAccountIdContactsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id/conversations',
    getApiV1AccountsAccountIdContactsIdConversationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id/labels',
    getApiV1AccountsAccountIdContactsIdLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/contacts/:id/labels',
    postApiV1AccountsAccountIdContactsIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/search',
    getApiV1AccountsAccountIdContactsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/contacts/filter',
    postApiV1AccountsAccountIdContactsFilterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/contacts/:id/contact_inboxes',
    postApiV1AccountsAccountIdContactsIdContactInboxesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id/contactable_inboxes',
    getApiV1AccountsAccountIdContactsIdContactableInboxesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/data_exports',
    postApiV1AccountsAccountIdDataExportsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/actions/contact_merge',
    postApiV1AccountsAccountIdActionsContactMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/automation_rules',
    getApiV1AccountsAccountIdAutomationRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/automation_rules',
    postApiV1AccountsAccountIdAutomationRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/automation_rules/:id',
    getApiV1AccountsAccountIdAutomationRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/automation_rules/:id',
    deleteApiV1AccountsAccountIdAutomationRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/automation_rules/:id',
    patchApiV1AccountsAccountIdAutomationRulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/portals',
    getApiV1AccountsAccountIdPortalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/portals',
    postApiV1AccountsAccountIdPortalsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/portals/:portal_slug',
    getApiV1AccountsAccountIdPortalsPortalSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/portals/:portal_slug',
    patchApiV1AccountsAccountIdPortalsPortalSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/portals/:portal_slug/categories',
    postApiV1AccountsAccountIdPortalsPortalSlugCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/portals/:portal_slug/articles',
    postApiV1AccountsAccountIdPortalsPortalSlugArticlesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/meta',
    getApiV1AccountsAccountIdConversationsMetaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/conversations',
    getApiV1AccountsAccountIdConversationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations',
    postApiV1AccountsAccountIdConversationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/filter',
    postApiV1AccountsAccountIdConversationsFilterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id',
    getApiV1AccountsAccountIdConversationsConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/conversations/:conversation_id',
    patchApiV1AccountsAccountIdConversationsConversationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_status',
    postApiV1AccountsAccountIdConversationsConversationIdToggleStatusHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_priority',
    postApiV1AccountsAccountIdConversationsConversationIdTogglePriorityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_typing_status',
    postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/update_last_seen',
    postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/custom_attributes',
    postApiV1AccountsAccountIdConversationsConversationIdCustomAttributesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/destroy_custom_attributes',
    postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/assignments',
    postApiV1AccountsAccountIdConversationsConversationIdAssignmentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/labels',
    getApiV1AccountsAccountIdConversationsConversationIdLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/labels',
    postApiV1AccountsAccountIdConversationsConversationIdLabelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/reporting_events',
    getApiV1AccountsAccountIdConversationsConversationIdReportingEventsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/accounts/:account_id/branded_email_layout',
    getApiV1AccountsAccountIdBrandedEmailLayoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/branded_email_layout',
    patchApiV1AccountsAccountIdBrandedEmailLayoutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes',
    getApiV1AccountsAccountIdInboxesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/inboxes',
    postApiV1AccountsAccountIdInboxesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes/:id',
    getApiV1AccountsAccountIdInboxesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/inboxes/:id',
    patchApiV1AccountsAccountIdInboxesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes/:id/message_templates',
    getApiV1AccountsAccountIdInboxesIdMessageTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes/:id/agent_bot',
    getApiV1AccountsAccountIdInboxesIdAgentBotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/inboxes/:id/set_agent_bot',
    postApiV1AccountsAccountIdInboxesIdSetAgentBotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/inbox_members/:inbox_id',
    getApiV1AccountsAccountIdInboxMembersInboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/inbox_members',
    postApiV1AccountsAccountIdInboxMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/inbox_members',
    deleteApiV1AccountsAccountIdInboxMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/inbox_members',
    patchApiV1AccountsAccountIdInboxMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/labels',
    getApiV1AccountsAccountIdLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/labels',
    postApiV1AccountsAccountIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/labels/:id',
    getApiV1AccountsAccountIdLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/labels/:id',
    deleteApiV1AccountsAccountIdLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/labels/:id',
    patchApiV1AccountsAccountIdLabelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages',
    getApiV1AccountsAccountIdConversationsConversationIdMessagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages',
    postApiV1AccountsAccountIdConversationsConversationIdMessagesHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id',
    deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id',
    patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/accounts/:account_id/integrations/apps',
    getApiV1AccountsAccountIdIntegrationsAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/integrations/hooks',
    postApiV1AccountsAccountIdIntegrationsHooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/integrations/hooks/:hook_id',
    deleteApiV1AccountsAccountIdIntegrationsHooksHookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/integrations/hooks/:hook_id',
    patchApiV1AccountsAccountIdIntegrationsHooksHookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/profile',
    getApiV1ProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/profile',
    putApiV1ProfileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/teams',
    getApiV1AccountsAccountIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/teams',
    postApiV1AccountsAccountIdTeamsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/teams/:team_id',
    getApiV1AccountsAccountIdTeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/teams/:team_id',
    deleteApiV1AccountsAccountIdTeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/teams/:team_id',
    patchApiV1AccountsAccountIdTeamsTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    getApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    postApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    patchApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/custom_filters',
    getApiV1AccountsAccountIdCustomFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/custom_filters',
    postApiV1AccountsAccountIdCustomFiltersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    getApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    deleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    patchApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/webhooks',
    getApiV1AccountsAccountIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/webhooks',
    postApiV1AccountsAccountIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/webhooks/:webhook_id',
    deleteApiV1AccountsAccountIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/webhooks/:webhook_id',
    patchApiV1AccountsAccountIdWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/reporting_events',
    getApiV1AccountsAccountIdReportingEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/reports',
    getApiV2AccountsAccountIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/reports/summary',
    getApiV2AccountsAccountIdReportsSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/reports/conversations',
    getApiV2AccountsAccountIdReportsConversationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/reports/conversations/',
    getApiV2AccountsAccountIdReportsConversationsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/channel',
    getApiV2AccountsAccountIdSummaryReportsChannelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/inbox',
    getApiV2AccountsAccountIdSummaryReportsInboxHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/agent',
    getApiV2AccountsAccountIdSummaryReportsAgentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/team',
    getApiV2AccountsAccountIdSummaryReportsTeamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/reports/first_response_time_distribution',
    getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/accounts/:account_id/reports/inbox_label_matrix',
    getApiV2AccountsAccountIdReportsInboxLabelMatrixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/:account_id/reports/outgoing_messages_count',
    getApiV2AccountsAccountIdReportsOutgoingMessagesCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/campaigns',
    getApiV1AccountsAccountIdCampaignsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:account_id/campaigns',
    postApiV1AccountsAccountIdCampaignsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:account_id/campaigns/:id',
    getApiV1AccountsAccountIdCampaignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/accounts/:account_id/campaigns/:id',
    deleteApiV1AccountsAccountIdCampaignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/:account_id/campaigns/:id',
    patchApiV1AccountsAccountIdCampaignsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
