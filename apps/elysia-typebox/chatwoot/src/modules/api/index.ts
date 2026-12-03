import { Elysia, t } from 'elysia'
import {
  AccountBrandedEmailLayoutPayloadSchema,
  AccountDetailSchema,
  AccountShowResponseSchema,
  AccountSummarySchema,
  AccountUpdatePayloadSchema,
  AgentSchema,
  AgentBotSchema,
  AgentBotCreateUpdatePayloadSchema,
  AgentConversationMetricsSchema,
  AgentCreatePayloadSchema,
  AgentSummarySchema,
  AgentUpdatePayloadSchema,
  ArticleSchema,
  ArticleCreateUpdatePayloadSchema,
  AuditLogSchema,
  AutomationRuleSchema,
  AutomationRuleCreateUpdatePayloadSchema,
  AutomationRuleItemSchema,
  BadRequestErrorSchema,
  BrandedEmailLayoutSchema,
  CampaignSchema,
  CampaignCreatePayloadSchema,
  CampaignFieldsSchema,
  CampaignUpdatePayloadSchema,
  CampaignWhatsappTemplateParamsSchema,
  CannedResponseSchema,
  CannedResponseCreateUpdatePayloadSchema,
  CategorySchema,
  CategoryCreateUpdatePayloadSchema,
  ChannelSummarySchema,
  ContactSchema,
  ContactBaseSchema,
  ContactConversationsResponseSchema,
  ContactCreatePayloadSchema,
  ContactInboxSchema,
  ContactInboxesSchema,
  ContactLabelsSchema,
  ContactListItemSchema,
  ContactMetaSchema,
  ContactShowResponseSchema,
  ContactUpdatePayloadSchema,
  ContactableInboxesResponseSchema,
  ContactsListResponseSchema,
  ConversationSchema,
  ConversationCreatePayloadSchema,
  ConversationLabelsSchema,
  ConversationListSchema,
  ConversationMessageCreatePayloadSchema,
  ConversationShowSchema,
  CustomAttributeSchema,
  CustomAttributeCreateUpdatePayloadSchema,
  CustomFilterSchema,
  CustomFilterCreateUpdatePayloadSchema,
  ExtendedContactSchema,
  FirstResponseTimeDistributionSchema,
  GenericIdSchema,
  InboxSchema,
  InboxContactSchema,
  InboxCreateApiChannelPayloadSchema,
  InboxCreateEmailChannelPayloadSchema,
  InboxCreateLineChannelPayloadSchema,
  InboxCreatePayloadSchema,
  InboxCreateSmsChannelPayloadSchema,
  InboxCreateTelegramChannelPayloadSchema,
  InboxCreateWebWidgetChannelPayloadSchema,
  InboxCreateWhatsappChannelPayloadSchema,
  InboxLabelMatrixSchema,
  InboxSummarySchema,
  InboxUpdateApiChannelPayloadSchema,
  InboxUpdateEmailChannelPayloadSchema,
  InboxUpdateLineChannelPayloadSchema,
  InboxUpdatePayloadSchema,
  InboxUpdateSmsChannelPayloadSchema,
  InboxUpdateTelegramChannelPayloadSchema,
  InboxUpdateWebWidgetChannelPayloadSchema,
  InboxUpdateWhatsappChannelPayloadSchema,
  IntegrationsAppSchema,
  IntegrationsHookSchema,
  IntegrationsHookCreatePayloadSchema,
  IntegrationsHookUpdatePayloadSchema,
  LabelSchema,
  LabelCreateUpdatePayloadSchema,
  MessageSchema,
  OutgoingMessagesCountSchema,
  PortalSchema,
  PortalConfigSchema,
  PortalCreateUpdatePayloadSchema,
  PortalItemSchema,
  PortalLogoSchema,
  PortalMetaSchema,
  PortalSingleSchema,
  ReportingEventSchema,
  ReportingEventMetaSchema,
  ReportingEventsListResponseSchema,
  RequestErrorSchema,
  TeamSchema,
  TeamCreateUpdatePayloadSchema,
  TeamSummarySchema,
  UserSchema,
  WebhookSchema,
  WebhookCreateUpdatePayloadSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccountBrandedEmailLayoutPayload: AccountBrandedEmailLayoutPayloadSchema,
    AccountDetail: AccountDetailSchema,
    AccountShowResponse: AccountShowResponseSchema,
    AccountSummary: AccountSummarySchema,
    AccountUpdatePayload: AccountUpdatePayloadSchema,
    Agent: AgentSchema,
    AgentBot: AgentBotSchema,
    AgentBotCreateUpdatePayload: AgentBotCreateUpdatePayloadSchema,
    AgentConversationMetrics: AgentConversationMetricsSchema,
    AgentCreatePayload: AgentCreatePayloadSchema,
    AgentSummary: AgentSummarySchema,
    AgentUpdatePayload: AgentUpdatePayloadSchema,
    Article: ArticleSchema,
    ArticleCreateUpdatePayload: ArticleCreateUpdatePayloadSchema,
    AuditLog: AuditLogSchema,
    AutomationRule: AutomationRuleSchema,
    AutomationRuleCreateUpdatePayload: AutomationRuleCreateUpdatePayloadSchema,
    AutomationRuleItem: AutomationRuleItemSchema,
    BadRequestError: BadRequestErrorSchema,
    BrandedEmailLayout: BrandedEmailLayoutSchema,
    Campaign: CampaignSchema,
    CampaignCreatePayload: CampaignCreatePayloadSchema,
    CampaignFields: CampaignFieldsSchema,
    CampaignUpdatePayload: CampaignUpdatePayloadSchema,
    CampaignWhatsappTemplateParams: CampaignWhatsappTemplateParamsSchema,
    CannedResponse: CannedResponseSchema,
    CannedResponseCreateUpdatePayload: CannedResponseCreateUpdatePayloadSchema,
    Category: CategorySchema,
    CategoryCreateUpdatePayload: CategoryCreateUpdatePayloadSchema,
    ChannelSummary: ChannelSummarySchema,
    Contact: ContactSchema,
    ContactBase: ContactBaseSchema,
    ContactConversationsResponse: ContactConversationsResponseSchema,
    ContactCreatePayload: ContactCreatePayloadSchema,
    ContactInbox: ContactInboxSchema,
    ContactInboxes: ContactInboxesSchema,
    ContactLabels: ContactLabelsSchema,
    ContactListItem: ContactListItemSchema,
    ContactMeta: ContactMetaSchema,
    ContactShowResponse: ContactShowResponseSchema,
    ContactUpdatePayload: ContactUpdatePayloadSchema,
    ContactableInboxesResponse: ContactableInboxesResponseSchema,
    ContactsListResponse: ContactsListResponseSchema,
    Conversation: ConversationSchema,
    ConversationCreatePayload: ConversationCreatePayloadSchema,
    ConversationLabels: ConversationLabelsSchema,
    ConversationList: ConversationListSchema,
    ConversationMessageCreatePayload: ConversationMessageCreatePayloadSchema,
    ConversationShow: ConversationShowSchema,
    CustomAttribute: CustomAttributeSchema,
    CustomAttributeCreateUpdatePayload: CustomAttributeCreateUpdatePayloadSchema,
    CustomFilter: CustomFilterSchema,
    CustomFilterCreateUpdatePayload: CustomFilterCreateUpdatePayloadSchema,
    ExtendedContact: ExtendedContactSchema,
    FirstResponseTimeDistribution: FirstResponseTimeDistributionSchema,
    GenericId: GenericIdSchema,
    Inbox: InboxSchema,
    InboxContact: InboxContactSchema,
    InboxCreateApiChannelPayload: InboxCreateApiChannelPayloadSchema,
    InboxCreateEmailChannelPayload: InboxCreateEmailChannelPayloadSchema,
    InboxCreateLineChannelPayload: InboxCreateLineChannelPayloadSchema,
    InboxCreatePayload: InboxCreatePayloadSchema,
    InboxCreateSmsChannelPayload: InboxCreateSmsChannelPayloadSchema,
    InboxCreateTelegramChannelPayload: InboxCreateTelegramChannelPayloadSchema,
    InboxCreateWebWidgetChannelPayload: InboxCreateWebWidgetChannelPayloadSchema,
    InboxCreateWhatsappChannelPayload: InboxCreateWhatsappChannelPayloadSchema,
    InboxLabelMatrix: InboxLabelMatrixSchema,
    InboxSummary: InboxSummarySchema,
    InboxUpdateApiChannelPayload: InboxUpdateApiChannelPayloadSchema,
    InboxUpdateEmailChannelPayload: InboxUpdateEmailChannelPayloadSchema,
    InboxUpdateLineChannelPayload: InboxUpdateLineChannelPayloadSchema,
    InboxUpdatePayload: InboxUpdatePayloadSchema,
    InboxUpdateSmsChannelPayload: InboxUpdateSmsChannelPayloadSchema,
    InboxUpdateTelegramChannelPayload: InboxUpdateTelegramChannelPayloadSchema,
    InboxUpdateWebWidgetChannelPayload: InboxUpdateWebWidgetChannelPayloadSchema,
    InboxUpdateWhatsappChannelPayload: InboxUpdateWhatsappChannelPayloadSchema,
    IntegrationsApp: IntegrationsAppSchema,
    IntegrationsHook: IntegrationsHookSchema,
    IntegrationsHookCreatePayload: IntegrationsHookCreatePayloadSchema,
    IntegrationsHookUpdatePayload: IntegrationsHookUpdatePayloadSchema,
    Label: LabelSchema,
    LabelCreateUpdatePayload: LabelCreateUpdatePayloadSchema,
    Message: MessageSchema,
    OutgoingMessagesCount: OutgoingMessagesCountSchema,
    Portal: PortalSchema,
    PortalConfig: PortalConfigSchema,
    PortalCreateUpdatePayload: PortalCreateUpdatePayloadSchema,
    PortalItem: PortalItemSchema,
    PortalLogo: PortalLogoSchema,
    PortalMeta: PortalMetaSchema,
    PortalSingle: PortalSingleSchema,
    ReportingEvent: ReportingEventSchema,
    ReportingEventMeta: ReportingEventMetaSchema,
    ReportingEventsListResponse: ReportingEventsListResponseSchema,
    RequestError: RequestErrorSchema,
    Team: TeamSchema,
    TeamCreateUpdatePayload: TeamCreateUpdatePayloadSchema,
    TeamSummary: TeamSummarySchema,
    User: UserSchema,
    Webhook: WebhookSchema,
    WebhookCreateUpdatePayload: WebhookCreateUpdatePayloadSchema,
  })
  .get('/api/v1/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountDetailsParams,
    response: { 200: 'AccountShowResponse', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Account'],
      summary: 'Get account details',
      description: 'Get the details of the current account',
      operationId: 'get-account-details',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAccountParams,
    body: 'AccountUpdatePayload',
    response: {
      200: 'AccountDetail',
      401: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Account'],
      summary: 'Update account',
      description: 'Update account details, settings, and custom attributes',
      operationId: 'update-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/audit_logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountAuditLogsParams,
    query: ApiModel.getAccountAuditLogsQuery,
    response: {
      200: ApiModel.getAccountAuditLogsResponse200,
      403: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Audit Logs'],
      summary: 'List Audit Logs in Account',
      description:
        'Get Details of Audit Log entries for an Account. This endpoint is only available in Enterprise editions and requires the audit_logs feature to be enabled.',
      operationId: 'get-account-audit-logs',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/agent_bots', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllAccountAgentBotsParams,
    response: { 200: ApiModel.listAllAccountAgentBotsResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['Account AgentBots'],
      summary: 'List all AgentBots',
      description: 'List all agent bots available for the current account',
      operationId: 'list-all-account-agent-bots',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/agent_bots', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createAnAccountAgentBotParams,
    body: 'AgentBotCreateUpdatePayload',
    response: { 200: 'AgentBot', 401: 'BadRequestError' },
    detail: {
      tags: ['Account AgentBots'],
      summary: 'Create an Agent Bot',
      description: 'Create an agent bot in the account',
      operationId: 'create-an-account-agent-bot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/agent_bots/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASingleAccountAgentBotParams,
    response: { 200: 'AgentBot', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Account AgentBots'],
      summary: 'Get an agent bot details',
      description: 'Get the details of an agent bot in the account',
      operationId: 'get-details-of-a-single-account-agent-bot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/agent_bots/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAnAccountAgentBotParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Account AgentBots'],
      summary: 'Delete an AgentBot',
      description: 'Delete an AgentBot from the account',
      operationId: 'delete-an-account-agent-bot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/agent_bots/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAnAccountAgentBotParams,
    body: 'AgentBotCreateUpdatePayload',
    response: { 200: 'AgentBot', 401: 'BadRequestError' },
    detail: {
      tags: ['Account AgentBots'],
      summary: 'Update an agent bot',
      description: "Update an agent bot's attributes",
      operationId: 'update-an-account-agent-bot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/agents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountAgentsParams,
    response: { 200: ApiModel.getAccountAgentsResponse200, 403: 'BadRequestError' },
    detail: {
      tags: ['Agents'],
      summary: 'List Agents in Account',
      description: 'Get Details of Agents in an Account',
      operationId: 'get-account-agents',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/agents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewAgentToAccountParams,
    body: 'AgentCreatePayload',
    response: { 200: 'Agent', 403: 'BadRequestError' },
    detail: {
      tags: ['Agents'],
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Account',
      operationId: 'add-new-agent-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/agents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAgentFromAccountParams,
    response: { 200: t.Void(), 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Agents'],
      summary: 'Remove an Agent from Account',
      description: 'Remove an Agent from Account',
      operationId: 'delete-agent-from-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/agents/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAgentInAccountParams,
    body: 'AgentUpdatePayload',
    response: { 200: 'Agent', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Agents'],
      summary: 'Update Agent in Account',
      description: 'Update an Agent in Account',
      operationId: 'update-agent-in-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/canned_responses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountCannedResponseParams,
    response: { 200: ApiModel.getAccountCannedResponseResponse200, 403: 'BadRequestError' },
    detail: {
      tags: ['Canned Responses'],
      summary: 'List all Canned Responses in an Account',
      description: 'Get Details of Canned Responses in an Account',
      operationId: 'get-account-canned-response',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/canned_responses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewCannedResponseToAccountParams,
    body: 'CannedResponseCreateUpdatePayload',
    response: { 200: 'CannedResponse', 403: 'BadRequestError' },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Add a New Canned Response',
      description: 'Add a new Canned Response to Account',
      operationId: 'add-new-canned-response-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/canned_responses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCannedResponseFromAccountParams,
    response: { 200: t.Void(), 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Remove a Canned Response from Account',
      description: 'Remove a Canned Response from Account',
      operationId: 'delete-canned-response-from-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/canned_responses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCannedResponseInAccountParams,
    body: 'CannedResponseCreateUpdatePayload',
    response: { 200: 'CannedResponse', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Update Canned Response in Account',
      description: 'Update a Canned Response in Account',
      operationId: 'update-canned-response-in-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/custom_attribute_definitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountCustomAttributeParams,
    query: ApiModel.getAccountCustomAttributeQuery,
    response: { 200: ApiModel.getAccountCustomAttributeResponse200, 403: 'BadRequestError' },
    detail: {
      tags: ['Custom Attributes'],
      summary: 'List all custom attributes in an account',
      description: 'Get details of custom attributes in an Account',
      operationId: 'get-account-custom-attribute',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/custom_attribute_definitions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewCustomAttributeToAccountParams,
    body: 'CustomAttributeCreateUpdatePayload',
    response: { 200: 'CustomAttribute', 403: 'BadRequestError' },
    detail: {
      tags: ['Custom Attributes'],
      summary: 'Add a new custom attribute',
      description: 'Add a new custom attribute to account',
      operationId: 'add-new-custom-attribute-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/custom_attribute_definitions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASingleCustomAttributeParams,
    response: { 200: 'CustomAttribute', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Custom Attributes'],
      summary: 'Get a custom attribute details',
      description: 'Get the details of a custom attribute in the account',
      operationId: 'get-details-of-a-single-custom-attribute',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/custom_attribute_definitions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCustomAttributeFromAccountParams,
    response: { 200: t.Void(), 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Custom Attributes'],
      summary: 'Remove a custom attribute from account',
      description: 'Remove a custom attribute from account',
      operationId: 'delete-custom-attribute-from-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateCustomAttributeInAccountParams,
      body: 'CustomAttributeCreateUpdatePayload',
      response: { 200: 'CustomAttribute', 403: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Custom Attributes'],
        summary: 'Update custom attribute in Account',
        description: 'Update a custom attribute in account',
        operationId: 'update-custom-attribute-in-account',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .get('/api/v1/accounts/:account_id/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactListParams,
    query: ApiModel.contactListQuery,
    response: { 200: 'ContactsListResponse', 400: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'List Contacts',
      description:
        'Listing all the resolved contacts with pagination (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number',
      operationId: 'contactList',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactCreateParams,
    body: 'ContactCreatePayload',
    response: { 200: 'ExtendedContact', 400: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Create Contact',
      description: 'Create a new Contact',
      operationId: 'contactCreate',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactDetailsParams,
    response: { 200: 'ContactShowResponse', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Show Contact',
      description: 'Get a contact belonging to the account using ID',
      operationId: 'contactDetails',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .put('/api/v1/accounts/:account_id/contacts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactUpdateParams,
    body: 'ContactUpdatePayload',
    response: { 204: 'ContactBase', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Update Contact',
      description: 'Update a contact belonging to the account using ID',
      operationId: 'contactUpdate',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactDeleteParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete Contact',
      description: 'Delete a contact belonging to the account using ID',
      operationId: 'contactDelete',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/contacts/:id/conversations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactConversationsParams,
    response: {
      200: 'ContactConversationsResponse',
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Contact Conversations',
      description: 'Get conversations associated with that contact',
      operationId: 'contactConversations',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/contacts/:id/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllLabelsOfAContactParams,
    response: { 200: 'ContactLabels', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Contact Labels'],
      summary: 'List Labels',
      description: 'Lists all the labels of a contact',
      operationId: 'list-all-labels-of-a-contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/contacts/:id/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactAddLabelsParams,
    body: ApiModel.contactAddLabelsBody,
    response: { 200: 'ContactLabels', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Contact Labels'],
      summary: 'Add Labels',
      description:
        'Add labels to a contact. Note that this API would overwrite the existing list of labels associated to the conversation.',
      operationId: 'contact-add-labels',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/contacts/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactSearchParams,
    query: ApiModel.contactSearchQuery,
    response: { 200: 'ContactsListResponse', 401: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Search Contacts',
      description:
        'Search the resolved contacts using a search key, currently supports email search (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number',
      operationId: 'contactSearch',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/contacts/filter', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactFilterParams,
    query: ApiModel.contactFilterQuery,
    body: ApiModel.contactFilterBody,
    response: { 200: 'ContactsListResponse', 400: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Contact Filter',
      description: 'Filter contacts with custom filter options and pagination',
      operationId: 'contactFilter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/contacts/:id/contact_inboxes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactInboxCreationParams,
    body: ApiModel.contactInboxCreationBody,
    response: { 200: 'ContactInboxes', 401: 'BadRequestError', 422: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Create contact inbox',
      description: 'Create a contact inbox record for an inbox',
      operationId: 'contactInboxCreation',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/contacts/:id/contactable_inboxes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactableInboxesGetParams,
    response: { 200: 'ContactableInboxesResponse', 401: 'BadRequestError', 422: 'BadRequestError' },
    detail: {
      tags: ['Contacts'],
      summary: 'Get Contactable Inboxes',
      description: 'Get List of contactable Inboxes',
      operationId: 'contactableInboxesGet',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/data_exports', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactExportCreateParams,
    body: ApiModel.contactExportCreateBody,
    response: {
      200: ApiModel.contactExportCreateResponse200,
      401: t.Void(),
      422: ApiModel.contactExportCreateResponse422,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Create Contact Export',
      description:
        'Create a tracked CSV export of contacts and queue it for background processing.\nRequires an administrator or a user with the `contact_manage` permission.\n\nSend export options only in the JSON request body. Query-string parameters are\nignored: they neither supply options nor override body values. An empty body\nuses the default columns and exports all resolved contacts in the account.\nUnknown body options and invalid option values return 422 without creating\nan export or queuing a job.\n',
      operationId: 'contactExportCreate',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/actions/contact_merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contactMergeParams,
    body: ApiModel.contactMergeBody,
    response: {
      200: 'ContactBase',
      400: 'BadRequestError',
      401: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Merge Contacts',
      description:
        'Merge two contacts into a single contact. The base contact remains and receives all\ndata from the mergee contact. After the merge, the mergee contact is permanently deleted.\n\nThis action is irreversible. All conversations, labels, and custom attributes from the\nmergee contact will be moved to the base contact.\n',
      operationId: 'contactMerge',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/automation_rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountAutomationRuleParams,
    query: ApiModel.getAccountAutomationRuleQuery,
    response: { 200: 'AutomationRule', 403: 'BadRequestError' },
    detail: {
      tags: ['Automation Rule'],
      summary: 'List all automation rules in an account',
      description: 'Get details of automation rules in an Account',
      operationId: 'get-account-automation-rule',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/automation_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewAutomationRuleToAccountParams,
    body: 'AutomationRuleCreateUpdatePayload',
    response: { 200: 'AutomationRule', 403: 'BadRequestError' },
    detail: {
      tags: ['Automation Rule'],
      summary: 'Add a new automation rule',
      description: 'Add a new automation rule to account',
      operationId: 'add-new-automation-rule-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/automation_rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASingleAutomationRuleParams,
    response: { 200: 'AutomationRule', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Automation Rule'],
      summary: 'Get a automation rule details',
      description: 'Get the details of a automation rule in the account',
      operationId: 'get-details-of-a-single-automation-rule',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/automation_rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAutomationRuleFromAccountParams,
    response: { 200: t.Void(), 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Automation Rule'],
      summary: 'Remove a automation rule from account',
      description: 'Remove a automation rule from account',
      operationId: 'delete-automation-rule-from-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/automation_rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAutomationRuleInAccountParams,
    body: 'AutomationRuleCreateUpdatePayload',
    response: { 200: 'AutomationRule', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Automation Rule'],
      summary: 'Update automation rule in Account',
      description: 'Update a automation rule in account',
      operationId: 'update-automation-rule-in-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/portals', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPortalParams,
    response: { 200: 'Portal', 403: 'BadRequestError' },
    detail: {
      tags: ['Help Center'],
      summary: 'List all portals in an account',
      description: 'Get details of portals in an Account',
      operationId: 'get-portal',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/portals', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewPortalToAccountParams,
    body: 'PortalCreateUpdatePayload',
    response: { 200: 'Portal', 403: 'BadRequestError' },
    detail: {
      tags: ['Help Center'],
      summary: 'Add a new portal',
      description: 'Add a new portal to account',
      operationId: 'add-new-portal-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/portals/:portal_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASinglePortalParams,
    response: { 200: 'PortalItem', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Help Center'],
      summary: 'Get a portal details',
      description: 'Get the details of a portal in the account',
      operationId: 'get-details-of-a-single-portal',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/portals/:portal_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePortalToAccountParams,
    body: 'PortalCreateUpdatePayload',
    response: { 200: 'PortalSingle', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Help Center'],
      summary: 'Update a portal',
      description: 'Update a portal to account',
      operationId: 'update-portal-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/portals/:portal_slug/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewCategoryToAccountParams,
    body: 'CategoryCreateUpdatePayload',
    response: { 200: 'Category', 403: 'BadRequestError' },
    detail: {
      tags: ['Help Center'],
      summary: 'Add a new category',
      description: 'Add a new category to portal',
      operationId: 'add-new-category-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/portals/:portal_slug/articles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewArticleToAccountParams,
    body: 'ArticleCreateUpdatePayload',
    response: { 200: 'Article', 403: 'BadRequestError' },
    detail: {
      tags: ['Help Center'],
      summary: 'Add a new article',
      description: 'Add a new article to portal',
      operationId: 'add-new-article-to-account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/conversations/meta', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.conversationListMetaParams,
    query: ApiModel.conversationListMetaQuery,
    response: { 200: ApiModel.conversationListMetaResponse200, 400: 'BadRequestError' },
    detail: {
      tags: ['Conversations'],
      summary: 'Get Conversation Counts',
      description: 'Get open, unassigned and all Conversation counts',
      operationId: 'conversationListMeta',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/conversations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.conversationListParams,
    query: ApiModel.conversationListQuery,
    response: { 200: 'ConversationList', 400: 'BadRequestError' },
    detail: {
      tags: ['Conversations'],
      summary: 'Conversations List',
      description: 'List all the conversations with pagination',
      operationId: 'conversationList',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/conversations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.newConversationParams,
    body: 'ConversationCreatePayload',
    response: { 200: ApiModel.newConversationResponse200, 403: 'BadRequestError' },
    detail: {
      tags: ['Conversations'],
      summary: 'Create New Conversation',
      description:
        'Creating a conversation in chatwoot requires a source id. \n\n Learn more about source_id: https://www.chatwoot.com/hc/user-guide/articles/1677839703-how-to-create-an-api-channel-inbox#send-messages-to-the-api-channel',
      operationId: 'newConversation',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
    },
  })
  .post('/api/v1/accounts/:account_id/conversations/filter', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.conversationFilterParams,
    query: ApiModel.conversationFilterQuery,
    body: ApiModel.conversationFilterBody,
    response: { 200: 'ConversationList', 400: 'BadRequestError' },
    detail: {
      tags: ['Conversations'],
      summary: 'Conversations Filter',
      description: 'Filter conversations with custom filter options and pagination',
      operationId: 'conversationFilter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/conversations/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfAConversationParams,
    response: { 200: 'ConversationShow', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Conversations'],
      summary: 'Conversation Details',
      description: 'Get all details regarding a conversation with all messages in the conversation',
      operationId: 'get-details-of-a-conversation',
      security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/conversations/:conversation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateConversationParams,
    body: ApiModel.updateConversationBody,
    response: {
      200: 'Conversation',
      401: 'BadRequestError',
      404: 'BadRequestError',
      422: ApiModel.updateConversationResponse422,
    },
    detail: {
      tags: ['Conversations'],
      summary: 'Update Conversation',
      description: 'Update Conversation Attributes',
      operationId: 'update-conversation',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
    },
  })
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_status',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.toggleStatusOfAConversationParams,
      body: ApiModel.toggleStatusOfAConversationBody,
      response: {
        200: ApiModel.toggleStatusOfAConversationResponse200,
        401: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Conversations'],
        summary: 'Toggle Status',
        description:
          'Toggle the status of a conversation. Pass `status` to explicitly set the\nconversation state. Use `snoozed` along with `snoozed_until` to snooze a\nconversation until a specific time. If `snoozed_until` is omitted, the\nconversation is snoozed until the next reply from the contact. Regardless\nof the value provided, snoozed conversations always reopen on the next\nreply from the contact.',
        operationId: 'toggle-status-of-a-conversation',
        security: [
          { userBearerAuth: [] },
          { agentBotBearerAuth: [] },
          { userApiKey: [] },
          { agentBotApiKey: [] },
        ],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_priority',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.togglePriorityOfAConversationParams,
      body: ApiModel.togglePriorityOfAConversationBody,
      response: {
        200: t.Void(),
        401: 'BadRequestError',
        404: 'BadRequestError',
        422: ApiModel.togglePriorityOfAConversationResponse422,
      },
      detail: {
        tags: ['Conversations'],
        summary: 'Toggle Priority',
        description: 'Toggles the priority of conversation',
        operationId: 'toggle-priority-of-a-conversation',
        security: [
          { userBearerAuth: [] },
          { agentBotBearerAuth: [] },
          { userApiKey: [] },
          { agentBotApiKey: [] },
        ],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_typing_status',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.toggleTypingStatusOfAConversationParams,
      body: ApiModel.toggleTypingStatusOfAConversationBody,
      response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations'],
        summary: 'Toggle Typing Status',
        description: 'Toggles the typing status for a conversation.',
        operationId: 'toggle-typing-status-of-a-conversation',
        security: [
          { userBearerAuth: [] },
          { agentBotBearerAuth: [] },
          { userApiKey: [] },
          { agentBotApiKey: [] },
        ],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/update_last_seen',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.conversationUpdateLastSeenParams,
      response: { 200: 'ConversationShow', 403: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations'],
        summary: 'Update Last Seen',
        description:
          'Updates the last seen of the conversation so that conversations will have the bubbles in the agents screen',
        operationId: 'conversationUpdateLastSeen',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/custom_attributes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateCustomAttributesOfAConversationParams,
      body: ApiModel.updateCustomAttributesOfAConversationBody,
      response: {
        200: ApiModel.updateCustomAttributesOfAConversationResponse200,
        401: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Conversations'],
        summary: 'Update Custom Attributes',
        description: 'Updates the custom attributes of a conversation',
        operationId: 'update-custom-attributes-of-a-conversation',
        security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/destroy_custom_attributes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.destroyCustomAttributesOfAConversationParams,
      body: ApiModel.destroyCustomAttributesOfAConversationBody,
      response: {
        200: ApiModel.destroyCustomAttributesOfAConversationResponse200,
        401: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Conversations'],
        summary: 'Destroy Custom Attributes',
        description: 'Removes the given custom attribute keys from a conversation',
        operationId: 'destroy-custom-attributes-of-a-conversation',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/assignments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.assignAConversationParams,
      body: ApiModel.assignAConversationBody,
      response: { 200: 'User', 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversation Assignments'],
        summary: 'Assign Conversation',
        description: 'Assign a conversation to an agent or a team',
        operationId: 'assign-a-conversation',
        security: [
          { userBearerAuth: [] },
          { agentBotBearerAuth: [] },
          { userApiKey: [] },
          { agentBotApiKey: [] },
        ],
      },
    },
  )
  .get('/api/v1/accounts/:account_id/conversations/:conversation_id/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllLabelsOfAConversationParams,
    response: { 200: 'ConversationLabels', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Conversations'],
      summary: 'List Labels',
      description: 'Lists all the labels of a conversation',
      operationId: 'list-all-labels-of-a-conversation',
      security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/labels',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.conversationAddLabelsParams,
      body: ApiModel.conversationAddLabelsBody,
      response: { 200: 'ConversationLabels', 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations'],
        summary: 'Add Labels',
        description:
          'Add labels to a conversation. Note that this API would overwrite the existing list of labels associated to the conversation.',
        operationId: 'conversation-add-labels',
        security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/reporting_events',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getConversationReportingEventsParams,
      response: {
        200: ApiModel.getConversationReportingEventsResponse200,
        403: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Conversations'],
        summary: 'Conversation Reporting Events',
        description:
          'Get reporting events for a specific conversation. This endpoint returns events such as first response time, resolution time, and other metrics for the conversation, sorted by creation time in ascending order.',
        operationId: 'get-conversation-reporting-events',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .get('/api/v1/accounts/:account_id/branded_email_layout', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountBrandedEmailLayoutParams,
    response: { 200: 'BrandedEmailLayout', 401: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Get account branded email layout',
      description:
        'Get the account-scoped Liquid HTML layout used as the fallback for branded email replies.',
      operationId: 'getAccountBrandedEmailLayout',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/branded_email_layout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAccountBrandedEmailLayoutParams,
    body: 'AccountBrandedEmailLayoutPayload',
    response: { 200: 'BrandedEmailLayout', 401: 'BadRequestError', 422: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update account branded email layout',
      description:
        'Update or clear the account-scoped Liquid HTML layout used as the fallback for branded email replies.',
      operationId: 'updateAccountBrandedEmailLayout',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/inboxes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllInboxesParams,
    response: {
      200: ApiModel.listAllInboxesResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Inboxes'],
      summary: 'List all inboxes',
      description: 'List all inboxes available in the current account',
      operationId: 'listAllInboxes',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/inboxes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inboxCreationParams,
    body: 'InboxCreatePayload',
    response: { 200: 'Inbox', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Create an inbox',
      description: 'You can create more than one website inbox in each account',
      operationId: 'inboxCreation',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/inboxes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetInboxParams,
    response: { 200: 'Inbox', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Get an inbox',
      description: 'Get an inbox available in the current account',
      operationId: 'GetInbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/inboxes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInboxParams,
    body: 'InboxUpdatePayload',
    response: { 200: 'Inbox', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update Inbox',
      description: 'Update an existing inbox',
      operationId: 'updateInbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/inboxes/:id/message_templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listWhatsappMessageTemplatesParams,
    query: ApiModel.listWhatsappMessageTemplatesQuery,
    response: {
      200: ApiModel.listWhatsappMessageTemplatesResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Inboxes'],
      summary: 'List WhatsApp message templates',
      description:
        'List the cached message templates available for a native or Twilio WhatsApp inbox',
      operationId: 'listWhatsappMessageTemplates',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/inboxes/:id/agent_bot', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInboxAgentBotParams,
    response: { 204: 'AgentBot', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Show Inbox Agent Bot',
      description: 'See if an agent bot is associated to the Inbox',
      operationId: 'getInboxAgentBot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/inboxes/:id/set_agent_bot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAgentBotParams,
    body: ApiModel.updateAgentBotBody,
    response: { 204: t.Void(), 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Add or remove agent bot',
      description:
        'To add an agent bot pass agent_bot id, to remove agent bot from an inbox pass null',
      operationId: 'updateAgentBot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/inbox_members/:inbox_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInboxMembersParams,
    response: {
      200: ApiModel.getInboxMembersResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Inboxes'],
      summary: 'List Agents in Inbox',
      description: 'Get Details of Agents in an Inbox',
      operationId: 'get-inbox-members',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/inbox_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewAgentToInboxParams,
    body: ApiModel.addNewAgentToInboxBody,
    response: {
      200: ApiModel.addNewAgentToInboxResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Inboxes'],
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Inbox',
      operationId: 'add-new-agent-to-inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/inbox_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAgentInInboxParams,
    body: ApiModel.deleteAgentInInboxBody,
    response: {
      200: t.Void(),
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Inboxes'],
      summary: 'Remove an Agent from Inbox',
      description: 'Remove an Agent from Inbox',
      operationId: 'delete-agent-in-inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/inbox_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAgentsInInboxParams,
    body: ApiModel.updateAgentsInInboxBody,
    response: {
      200: ApiModel.updateAgentsInInboxResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update Agents in Inbox',
      description: 'All agents except the one passed in params will be removed',
      operationId: 'update-agents-in-inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllLabelsParams,
    response: { 200: ApiModel.listAllLabelsResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['Labels'],
      summary: 'List all labels',
      description: 'List all labels available in the current account',
      operationId: 'list-all-labels',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createALabelParams,
    body: 'LabelCreateUpdatePayload',
    response: { 200: 'Label', 401: 'BadRequestError' },
    detail: {
      tags: ['Labels'],
      summary: 'Create a label',
      description: 'Create a label in the account',
      operationId: 'create-a-label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASingleLabelParams,
    response: { 200: 'Label', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Labels'],
      summary: 'Get a label',
      description: 'Get the details of a label in the account',
      operationId: 'get-details-of-a-single-label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteALabelParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Labels'],
      summary: 'Delete a label',
      description: 'Delete a label from the account',
      operationId: 'delete-a-label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateALabelParams,
    body: 'LabelCreateUpdatePayload',
    response: { 200: 'Label', 401: 'BadRequestError' },
    detail: {
      tags: ['Labels'],
      summary: 'Update a label',
      description: "Update a label's attributes",
      operationId: 'update-a-label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listAllMessagesParams,
      query: ApiModel.listAllMessagesQuery,
      response: {
        200: ApiModel.listAllMessagesResponse200,
        401: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Messages'],
        summary: 'Get messages',
        description: 'List all messages of a conversation',
        operationId: 'list-all-messages',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createANewMessageInAConversationParams,
      body: 'ConversationMessageCreatePayload',
      response: {
        200: ApiModel.createANewMessageInAConversationResponse200,
        403: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Messages'],
        summary: 'Create New Message',
        description:
          'Create a new message in the conversation.\n\nUse `application/json` for text messages and `multipart/form-data` when the\nmessage includes file attachments.\n\n### Multipart attachment request\n\nSend files with the `attachments[]` form field. `curl -F` sets the\n`multipart/form-data` content type and boundary automatically.\n\n```bash\ncurl -X POST "https://app.chatwoot.com/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages" \\\n  -H "Authorization: Bearer <your-api-token>" \\\n  -F "content=Here is the screenshot" \\\n  -F "message_type=outgoing" \\\n  -F "private=false" \\\n  -F "attachments[]=@/path/to/screenshot.png"\n```\n\n### Replying to a message\n\nSet `content_attributes.in_reply_to` to a Chatwoot message ID in this conversation,\nor `content_attributes.in_reply_to_external_id` to its `source_id`.\nChatwoot resolves the other reference and displays the quoted message.\n\n```json\n{\n  "content": "Yes, that one is in stock",\n  "content_attributes": {\n    "in_reply_to_external_id": "external-message-123"\n  }\n}\n```\n\n## WhatsApp Template Messages\n\nFor WhatsApp channels, you can send structured template messages using the `template_params` field. \nTemplates must be pre-approved in WhatsApp Business Manager.\n\nBy default, `content` is treated as the already-rendered transcript text for\ncompatibility with existing API and mobile clients. To submit the original\ntemplate body instead, set `template_params.content_mode` to `raw_template`;\nChatwoot will substitute `processed_params.body` before saving the transcript.\n\n### Example Templates\n\n**Text with Image Header:**\n```json\n{\n  "content": "Hi your order 121212 is confirmed. Please wait for further updates",\n  "template_params": {\n    "name": "order_confirmation",\n    "category": "MARKETING",\n    "language": "en",\n    "processed_params": {\n      "body": {\n        "1": "121212"\n      },\n      "header": {\n        "media_url": "https://picsum.photos/200/300",\n        "media_type": "image"\n      }\n    }\n  }\n}\n```\n\n**Text with Copy Code Button:**\n```json\n{\n  "content": "Special offer! Get 30% off your next purchase. Use the code below",\n  "template_params": {\n    "name": "discount_coupon",\n    "category": "MARKETING",\n    "language": "en",\n    "processed_params": {\n      "body": {\n        "discount_percentage": "30"\n      },\n      "buttons": [{\n        "type": "copy_code",\n        "parameter": "SAVE20"\n      }]\n    }\n  }\n}\n```\n',
        operationId: 'create-a-new-message-in-a-conversation',
        security: [
          { userBearerAuth: [] },
          { agentBotBearerAuth: [] },
          { userApiKey: [] },
          { agentBotApiKey: [] },
        ],
      },
    },
  )
  .delete(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteAMessageParams,
      response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Messages'],
        summary: 'Delete a message',
        description: "Delete a message and it's attachments from the conversation.",
        operationId: 'delete-a-message',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .patch(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateMessageStatusParams,
      body: ApiModel.updateMessageStatusBody,
      response: {
        200: ApiModel.updateMessageStatusResponse200,
        401: 'BadRequestError',
        403: 'BadRequestError',
        404: 'BadRequestError',
      },
      detail: {
        tags: ['Messages'],
        summary: 'Update message status',
        description:
          "Updates the delivery status of a single message. Available only for messages in\nAPI channel inboxes, where your own system is responsible for delivering messages\nand reporting what happened. Use this to push `sent`, `delivered`, and `read`\nreceipts into Chatwoot, for example, to mark an agent's message as read when the\nend user views it in your client, so the agent sees the read indicator on the\nmessage.\n\nA message already marked `read` cannot be moved back to `delivered`. When\nreporting a failure, include `external_error` with the reason, which is shown to\nthe agent along with the failed indicator.\n",
        operationId: 'update-message-status',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .get('/api/v1/accounts/:account_id/integrations/apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfAllIntegrationsParams,
    response: {
      200: ApiModel.getDetailsOfAllIntegrationsResponse200,
      401: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Integrations'],
      summary: 'List all the Integrations',
      description: 'Get the details of all Integrations available for the account',
      operationId: 'get-details-of-all-integrations',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/integrations/hooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createAnIntegrationHookParams,
    body: 'IntegrationsHookCreatePayload',
    response: { 200: 'IntegrationsHook', 401: 'BadRequestError' },
    detail: {
      tags: ['Integrations'],
      summary: 'Create an integration hook',
      description: 'Create an integration hook',
      operationId: 'create-an-integration-hook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/integrations/hooks/:hook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAnIntegrationHookParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Integrations'],
      summary: 'Delete an Integration Hook',
      description: 'Delete an Integration Hook',
      operationId: 'delete-an-integration-hook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/integrations/hooks/:hook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAnIntegrationsHookParams,
    body: 'IntegrationsHookUpdatePayload',
    response: { 200: 'IntegrationsHook', 401: 'BadRequestError' },
    detail: {
      tags: ['Integrations'],
      summary: 'Update an Integration Hook',
      description: 'Update an Integration Hook',
      operationId: 'update-an-integrations-hook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', 401: 'BadRequestError' },
    detail: {
      tags: ['Profile'],
      summary: 'Fetch user profile',
      description: 'Get the user profile details',
      operationId: 'fetchProfile',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .put('/api/v1/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateProfileBody,
    response: { 200: 'User', 401: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Update user profile',
      description: 'Update the user profile details',
      operationId: 'updateProfile',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllTeamsParams,
    response: { 200: ApiModel.listAllTeamsResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['Teams'],
      summary: 'List all teams',
      description: 'List all teams available in the current account',
      operationId: 'list-all-teams',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/teams', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createATeamParams,
    body: 'TeamCreateUpdatePayload',
    response: { 200: 'Team', 401: 'BadRequestError' },
    detail: {
      tags: ['Teams'],
      summary: 'Create a team',
      description: 'Create a team in the account',
      operationId: 'create-a-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/teams/:team_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASingleTeamParams,
    response: { 200: 'Team', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Teams'],
      summary: 'Get a team details',
      description: 'Get the details of a team in the account',
      operationId: 'get-details-of-a-single-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/teams/:team_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteATeamParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Teams'],
      summary: 'Delete a team',
      description: 'Delete a team from the account',
      operationId: 'delete-a-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/teams/:team_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateATeamParams,
    body: 'TeamCreateUpdatePayload',
    response: { 200: 'Team', 401: 'BadRequestError' },
    detail: {
      tags: ['Teams'],
      summary: 'Update a team',
      description: "Update a team's attributes",
      operationId: 'update-a-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/teams/:team_id/team_members', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTeamMembersParams,
    response: {
      200: ApiModel.getTeamMembersResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'List Agents in Team',
      description: 'Get Details of Agents in an Team',
      operationId: 'get-team-members',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/teams/:team_id/team_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addNewAgentToTeamParams,
    body: ApiModel.addNewAgentToTeamBody,
    response: {
      200: ApiModel.addNewAgentToTeamResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Team',
      operationId: 'add-new-agent-to-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/teams/:team_id/team_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAgentInTeamParams,
    body: ApiModel.deleteAgentInTeamBody,
    response: {
      200: t.Void(),
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove an Agent from Team',
      description: 'Remove an Agent from Team',
      operationId: 'delete-agent-in-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/teams/:team_id/team_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAgentsInTeamParams,
    body: ApiModel.updateAgentsInTeamBody,
    response: {
      200: ApiModel.updateAgentsInTeamResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
      422: 'BadRequestError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update Agents in Team',
      description: 'All agents except the one passed in params will be removed',
      operationId: 'update-agents-in-team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/custom_filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllFiltersParams,
    query: ApiModel.listAllFiltersQuery,
    response: { 200: ApiModel.listAllFiltersResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['Custom Filters'],
      summary: 'List all custom filters',
      description: 'List all custom filters in a category of a user',
      operationId: 'list-all-filters',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/custom_filters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createACustomFilterParams,
    query: ApiModel.createACustomFilterQuery,
    body: 'CustomFilterCreateUpdatePayload',
    response: { 200: 'CustomFilter', 401: 'BadRequestError' },
    detail: {
      tags: ['Custom Filters'],
      summary: 'Create a custom filter',
      description: 'Create a custom filter in the account',
      operationId: 'create-a-custom-filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/custom_filters/:custom_filter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDetailsOfASingleCustomFilterParams,
    response: { 200: 'CustomFilter', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Custom Filters'],
      summary: 'Get a custom filter details',
      description: 'Get the details of a custom filter in the account',
      operationId: 'get-details-of-a-single-custom-filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/custom_filters/:custom_filter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteACustomFilterParams,
    response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Custom Filters'],
      summary: 'Delete a custom filter',
      description: 'Delete a custom filter from the account',
      operationId: 'delete-a-custom-filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateACustomFilterParams,
      body: 'CustomFilterCreateUpdatePayload',
      response: { 200: 'CustomFilter', 401: 'BadRequestError' },
      detail: {
        tags: ['Custom Filters'],
        summary: 'Update a custom filter',
        description: "Update a custom filter's attributes",
        operationId: 'update-a-custom-filter',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .get('/api/v1/accounts/:account_id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllWebhooksParams,
    response: { 200: ApiModel.listAllWebhooksResponse200, 401: 'BadRequestError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List all webhooks',
      description: 'List all webhooks in the account',
      operationId: 'list-all-webhooks',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createAWebhookParams,
    body: 'WebhookCreateUpdatePayload',
    response: { 200: 'Webhook', 401: 'BadRequestError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Add a webhook',
      description: 'Add a webhook subscription to the account',
      operationId: 'create-a-webhook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAWebhookParams,
    response: { 200: t.Void(), 401: ApiModel.deleteAWebhookResponse401, 404: 'BadRequestError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description: 'Delete a webhook from the account',
      operationId: 'delete-a-webhook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAWebhookParams,
    body: 'WebhookCreateUpdatePayload',
    response: { 200: 'Webhook', 401: 'BadRequestError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook object',
      description: 'Update a webhook object in the account',
      operationId: 'update-a-webhook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/reporting_events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountReportingEventsParams,
    query: ApiModel.getAccountReportingEventsQuery,
    response: { 200: 'ReportingEventsListResponse', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Account Reporting Events',
      description:
        'Get paginated reporting events for the account. This endpoint returns reporting events such as first response time, resolution time, and other metrics. Only administrators can access this endpoint. Results are paginated with 25 items per page.',
      operationId: 'get-account-reporting-events',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllConversationStatisticsParams,
    query: ApiModel.listAllConversationStatisticsQuery,
    response: {
      200: ApiModel.listAllConversationStatisticsResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get Account reports',
      description: 'Get Account reports for a specific type, metric and date range',
      operationId: 'list-all-conversation-statistics',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/reports/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAllConversationStatisticsSummaryParams,
    query: ApiModel.listAllConversationStatisticsSummaryQuery,
    response: { 200: 'AccountSummary', 403: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get Account reports summary',
      description: 'Get Account reports summary for a specific type and date range',
      operationId: 'list-all-conversation-statistics-summary',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/reports/conversations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountConversationMetricsParams,
    query: ApiModel.getAccountConversationMetricsQuery,
    response: {
      200: ApiModel.getAccountConversationMetricsResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Account Conversation Metrics',
      description: 'Get conversation metrics for Account',
      operationId: 'get-account-conversation-metrics',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/reports/conversations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentConversationMetricsParams,
    query: ApiModel.getAgentConversationMetricsQuery,
    response: {
      200: ApiModel.getAgentConversationMetricsResponse200,
      403: 'BadRequestError',
      404: 'BadRequestError',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Agent Conversation Metrics',
      description: 'Get conversation metrics for Agent',
      operationId: 'get-agent-conversation-metrics',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/summary_reports/channel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getChannelSummaryReportParams,
    query: ApiModel.getChannelSummaryReportQuery,
    response: { 200: 'ChannelSummary', 400: 'BadRequestError', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by channel type',
      description:
        'Get conversation counts grouped by channel type and status for a given date range.\nReturns statistics for each channel type including open, resolved, pending, snoozed, and total conversation counts.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.10.0 and above. The date range is limited to a maximum of 6 months.\n',
      operationId: 'get-channel-summary-report',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/summary_reports/inbox', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInboxSummaryReportParams,
    query: ApiModel.getInboxSummaryReportQuery,
    response: { 200: 'InboxSummary', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by inbox',
      description:
        'Get conversation statistics grouped by inbox for a given date range.\nReturns metrics for each inbox including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      operationId: 'get-inbox-summary-report',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/summary_reports/agent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentSummaryReportParams,
    query: ApiModel.getAgentSummaryReportQuery,
    response: { 200: 'AgentSummary', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by agent',
      description:
        'Get conversation statistics grouped by agent for a given date range.\nReturns metrics for each agent including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      operationId: 'get-agent-summary-report',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/summary_reports/team', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTeamSummaryReportParams,
    query: ApiModel.getTeamSummaryReportQuery,
    response: { 200: 'TeamSummary', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by team',
      description:
        'Get conversation statistics grouped by team for a given date range.\nReturns metrics for each team including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      operationId: 'get-team-summary-report',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get(
    '/api/v2/accounts/:account_id/reports/first_response_time_distribution',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFirstResponseTimeDistributionParams,
      query: ApiModel.getFirstResponseTimeDistributionQuery,
      response: { 200: 'FirstResponseTimeDistribution', 403: 'BadRequestError' },
      detail: {
        tags: ['Reports'],
        summary: 'Get first response time distribution by channel',
        description:
          'Get the distribution of first response times grouped by channel type.\nReturns conversation counts in different time buckets (0-1h, 1-4h, 4-8h, 8-24h, 24h+) for each channel type.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
        operationId: 'get-first-response-time-distribution',
        security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      },
    },
  )
  .get('/api/v2/accounts/:account_id/reports/inbox_label_matrix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInboxLabelMatrixParams,
    query: ApiModel.getInboxLabelMatrixQuery,
    response: { 200: 'InboxLabelMatrix', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get inbox-label matrix report',
      description:
        'Get a matrix showing the count of conversations for each inbox-label combination.\nReturns a list of inboxes, labels, and a 2D matrix where each cell contains the count of conversations\nin a specific inbox that have a specific label applied.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      operationId: 'get-inbox-label-matrix',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v2/accounts/:account_id/reports/outgoing_messages_count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOutgoingMessagesCountParams,
    query: ApiModel.getOutgoingMessagesCountQuery,
    response: { 200: 'OutgoingMessagesCount', 403: 'BadRequestError' },
    detail: {
      tags: ['Reports'],
      summary: 'Get outgoing messages count grouped by entity',
      description:
        'Get the count of outgoing messages grouped by a specified entity (agent, team, inbox, or label).\nWhen grouped by agent, messages sent by bots (AgentBot, Captain::Assistant) are excluded.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      operationId: 'get-outgoing-messages-count',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/campaigns', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCampaignsParams,
    response: { 200: ApiModel.listCampaignsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Campaigns'],
      summary: 'List campaigns',
      description:
        'List all campaigns in the account. The response is an unpaginated array. Requires an account administrator and API access enabled for the account.',
      operationId: 'list-campaigns',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .post('/api/v1/accounts/:account_id/campaigns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCampaignParams,
    body: 'CampaignCreatePayload',
    response: { 200: 'Campaign', 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Campaigns'],
      summary: 'Create a campaign',
      description:
        'Create a campaign. For a supported messaging inbox, provide scheduled_at to schedule a one-off campaign; omitting it makes the campaign eligible for the next scheduler run. Website campaigns use trigger_rules instead. Channel-specific campaign availability and requirements still apply. One-off campaigns require at least one audience label for delivery. WhatsApp campaigns also require template_params with the selected template name, language, and any variable values. A successful creation response does not confirm delivery. Requires an account administrator and API access enabled for the account.',
      operationId: 'create-campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .get('/api/v1/accounts/:account_id/campaigns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCampaignParams,
    response: { 200: 'Campaign', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Campaigns'],
      summary: 'Get a campaign',
      description:
        'Retrieve a campaign using its account-scoped ID. Requires an account administrator and API access enabled for the account.',
      operationId: 'get-campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .delete('/api/v1/accounts/:account_id/campaigns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCampaignParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Campaigns'],
      summary: 'Delete a campaign',
      description:
        'Delete a campaign from the account. Requires an account administrator and API access enabled for the account.',
      operationId: 'delete-campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
  .patch('/api/v1/accounts/:account_id/campaigns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCampaignParams,
    body: 'CampaignUpdatePayload',
    response: { 200: 'Campaign', 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Campaigns'],
      summary: 'Update a campaign',
      description:
        'Update campaign fields, including scheduled_at to reschedule an active one-off campaign. Completed campaigns cannot be updated. Requires an account administrator and API access enabled for the account.',
      operationId: 'update-campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
    },
  })
