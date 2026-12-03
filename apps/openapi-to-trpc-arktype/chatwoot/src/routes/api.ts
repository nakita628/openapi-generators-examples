import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountDetailSchema,
  AccountShowResponseSchema,
  AccountSummarySchema,
  AgentBotSchema,
  AgentConversationMetricsSchema,
  AgentSchema,
  AgentSummarySchema,
  ArticleSchema,
  AuditLogSchema,
  AutomationRuleSchema,
  BrandedEmailLayoutSchema,
  CampaignFieldsSchema,
  CampaignSchema,
  CannedResponseSchema,
  CategorySchema,
  ChannelSummarySchema,
  ContactBaseSchema,
  ContactConversationsResponseSchema,
  ContactInboxesSchema,
  ContactLabelsSchema,
  ContactSchema,
  ContactShowResponseSchema,
  ContactableInboxesResponseSchema,
  ContactsListResponseSchema,
  ConversationLabelsSchema,
  ConversationListSchema,
  ConversationSchema,
  ConversationShowSchema,
  CustomAttributeSchema,
  CustomFilterSchema,
  ExtendedContactSchema,
  FirstResponseTimeDistributionSchema,
  GenericIdSchema,
  InboxCreateApiChannelPayloadSchema,
  InboxCreateEmailChannelPayloadSchema,
  InboxCreateLineChannelPayloadSchema,
  InboxCreateSmsChannelPayloadSchema,
  InboxCreateTelegramChannelPayloadSchema,
  InboxCreateWebWidgetChannelPayloadSchema,
  InboxCreateWhatsappChannelPayloadSchema,
  InboxLabelMatrixSchema,
  InboxSchema,
  InboxSummarySchema,
  InboxUpdateApiChannelPayloadSchema,
  InboxUpdateEmailChannelPayloadSchema,
  InboxUpdateLineChannelPayloadSchema,
  InboxUpdateSmsChannelPayloadSchema,
  InboxUpdateTelegramChannelPayloadSchema,
  InboxUpdateWebWidgetChannelPayloadSchema,
  InboxUpdateWhatsappChannelPayloadSchema,
  IntegrationsAppSchema,
  IntegrationsHookSchema,
  LabelSchema,
  MessageSchema,
  OutgoingMessagesCountSchema,
  PortalItemSchema,
  PortalSchema,
  PortalSingleSchema,
  ReportingEventSchema,
  ReportingEventsListResponseSchema,
  TeamSchema,
  TeamSummarySchema,
  UserSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1AccountsAccountId: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(AccountShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'name?': type('string').describe('Name of the account'),
        'locale?': type('string').describe('The locale of the account'),
        'domain?': type('string').describe('The domain of the account'),
        'support_email?': type('string').describe('The support email of the account'),
        'auto_resolve_after?': type(
          'number.integer >= 10 & number.integer <= 1439856 | null',
        ).describe('Auto resolve conversations after specified minutes'),
        'auto_resolve_message?': type('string | null').describe(
          'Message to send when auto resolving',
        ),
        'auto_resolve_ignore_waiting?': type('boolean | null').describe(
          'Whether to ignore waiting conversations for auto resolve',
        ),
        'industry?': type('string').describe('Industry type'),
        'company_size?': type('string').describe('Company size'),
        'timezone?': type('string').describe('Account timezone'),
      }),
    )
    .output(AccountDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAuditLogs: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'page?': 'number.integer',
        'q?': 'string',
        'types?': 'string[]',
        'since?': 'number.integer',
        'until?': 'number.integer',
        'sort?': "'desc' | 'asc'",
      }),
    )
    .output(
      type({
        'per_page?': type('number.integer').describe('Number of items per page'),
        'total_entries?': type('number.integer').describe('Total number of audit log entries'),
        'current_page?': type('number.integer').describe('Current page number'),
        'audit_logs?': type(AuditLogSchema).array().describe('Array of audit log entries'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBots: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(AgentBotSchema).array().describe('Array of agent bots'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgentBots: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'name?': type('string').describe('The name of the agent bot'),
        'description?': type('string').describe('The description of the agent bot'),
        'outgoing_url?': type('string').describe('The webhook URL for the bot'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the agent bot avatar',
        ),
        'bot_type?': type('number.integer').describe('The type of the bot (0 for webhook)'),
        'bot_config?': type({}).describe('The configuration for the bot'),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number.integer',
        'name?': type('string').describe('The name of the agent bot'),
        'description?': type('string').describe('The description of the agent bot'),
        'outgoing_url?': type('string').describe('The webhook URL for the bot'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the agent bot avatar',
        ),
        'bot_type?': type('number.integer').describe('The type of the bot (0 for webhook)'),
        'bot_config?': type({}).describe('The configuration for the bot'),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgents: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(AgentSchema).array().describe('Array of all active agents'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgents: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        name: type('string').describe('Full Name of the agent'),
        email: type('string').describe('Email of the Agent'),
        role: type("'agent' | 'administrator'").describe('Whether its administrator or agent'),
        'availability?': type("'online' | 'busy' | 'offline'").describe(
          'The configured availability of the agent.',
        ),
        'auto_offline?': type('boolean').describe(
          'Whether the agent is automatically marked offline when they are away.',
        ),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentsId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number.integer',
        role: type("'agent' | 'administrator'").describe('Whether its administrator or agent'),
        'availability?': type("'online' | 'busy' | 'offline'").describe(
          'The configured availability of the agent.',
        ),
        'auto_offline?': type('boolean').describe(
          'Whether the agent is automatically marked offline when they are away.',
        ),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(CannedResponseSchema).array().describe('Array of all canned responses'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'content?': type('string').describe('Message content for canned response'),
        'short_code?': type('string').describe(
          'Short Code for quick access of the canned response',
        ),
      }),
    )
    .output(CannedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number.integer',
        'content?': type('string').describe('Message content for canned response'),
        'short_code?': type('string').describe(
          'Short Code for quick access of the canned response',
        ),
      }),
    )
    .output(CannedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(type({ account_id: 'number.integer', attribute_model: "'0' | '1'" }))
    .output(type(CustomAttributeSchema).array().describe('Array of all custom attributes'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'attribute_display_name?': type('string').describe('Attribute display name'),
        'attribute_display_type?': type('number.integer').describe(
          'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
        ),
        'attribute_description?': type('string').describe('Attribute description'),
        'attribute_key?': type('string').describe('Attribute unique key value'),
        'attribute_values?': type('string[]').describe('Attribute values'),
        'attribute_model?': type('number.integer').describe(
          'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
        ),
        'regex_pattern?': type('string').describe(
          'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
        ),
        'regex_cue?': type('string').describe(
          'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
        ),
      }),
    )
    .output(CustomAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .output(CustomAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number.integer',
        'attribute_display_name?': type('string').describe('Attribute display name'),
        'attribute_display_type?': type('number.integer').describe(
          'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
        ),
        'attribute_description?': type('string').describe('Attribute description'),
        'attribute_key?': type('string').describe('Attribute unique key value'),
        'attribute_values?': type('string[]').describe('Attribute values'),
        'attribute_model?': type('number.integer').describe(
          'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
        ),
        'regex_pattern?': type('string').describe(
          'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
        ),
        'regex_cue?': type('string').describe(
          'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
        ),
      }),
    )
    .output(CustomAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContacts: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'sort?':
          "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
        'page?': 'number.integer',
      }),
    )
    .output(ContactsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContacts: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        inbox_id: type('number').describe('ID of the inbox to which the contact belongs'),
        'name?': type('string').describe('name of the contact'),
        'email?': type('string').describe('email of the contact'),
        'blocked?': type('boolean').describe('whether the contact is blocked or not'),
        'phone_number?': type('string').describe('phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the contact avatar',
        ),
        'identifier?': type('string').describe(
          'A unique identifier for the contact in external system',
        ),
        'additional_attributes?': type({}).describe(
          'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
        ),
        'custom_attributes?': type({}).describe(
          'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
        ),
      }),
    )
    .output(ExtendedContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(ContactShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AccountsAccountIdContactsId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number',
        'name?': type('string').describe('name of the contact'),
        'email?': type('string').describe('email of the contact'),
        'blocked?': type('boolean').describe('whether the contact is blocked or not'),
        'phone_number?': type('string').describe('phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the contact avatar',
        ),
        'identifier?': type('string').describe(
          'A unique identifier for the contact in external system',
        ),
        'additional_attributes?': type({}).describe(
          'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
        ),
        'custom_attributes?': type({}).describe(
          'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
        ),
      }),
    )
    .output(ContactBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdContactsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdConversations: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(ContactConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(ContactLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number',
        labels: type('string[]').describe('Array of labels (comma-separated strings)'),
      }),
    )
    .output(ContactLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsSearch: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'q?': 'string',
        'sort?':
          "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
        'page?': 'number.integer',
      }),
    )
    .output(ContactsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsFilter: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'page?': 'number',
        'payload?': type(
          type({
            'attribute_key?': type('string').describe('filter attribute name'),
            'filter_operator?': type(
              "'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'",
            ).describe('filter operator name'),
            'values?': type('string[]').describe('array of the attribute values to filter'),
            'timezone?': type('string').describe(
              'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
            ),
            'query_operator?': type("'AND' | 'OR'").describe('query operator name'),
          }),
        ).array(),
      }),
    )
    .output(ContactsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdContactInboxes: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number',
        inbox_id: type('number').describe('The ID of the inbox'),
        'source_id?': type('string').describe('Contact Inbox Source Id'),
      }),
    )
    .output(ContactInboxesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdContactableInboxes: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(ContactableInboxesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdDataExports: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'column_names?': type('string[]').describe(
          'Contact column names to export. Omitted or empty uses the default columns.',
        ),
        'payload?': type(
          type({
            attribute_key: 'string',
            'attribute_model?': 'string | null',
            filter_operator: 'string',
            'query_operator?': 'string | null',
            'custom_attribute_type?': 'string | null',
            values: type('string | number | boolean')
              .array()
              .describe(
                'Values must match the selected attribute and operator; text attributes require strings.',
              ),
            'timezone?': type('string').describe(
              'IANA timezone for date filters. Omit to use UTC.',
            ),
            '+': 'reject',
          }),
        )
          .array()
          .describe(
            'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
          ),
        'label?': type('string').describe(
          'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
        ),
        'scope_name?': type('string').describe(
          'Display name for the selection. Does not filter contacts.',
        ),
      }),
    )
    .output(
      type({
        id: 'number.integer',
        name: 'string',
        data_type: "'contacts'",
        status: "'pending' | 'processing' | 'completed' | 'failed'",
        export_options: type({}).describe(
          'Validated body options with default columns filled in and duplicate columns removed.',
        ),
        processed_records: 'number.integer',
        'total_records?': 'number.integer | null',
        'error_message?': 'string | null',
        'initiated_by?': type(
          type({ 'id?': 'number.integer', 'name?': 'string', 'email?': 'string' }),
        ).or('null'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'completed_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'artifacts_expired_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'stalled?': 'boolean',
        downloadable: 'boolean',
        'can_rerun?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdActionsContactMerge: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        base_contact_id: type('number.integer').describe(
          'ID of the contact that will remain after the merge and receive all data',
        ),
        mergee_contact_id: type('number.integer').describe(
          'ID of the contact that will be merged into the base contact and deleted',
        ),
      }),
    )
    .output(ContactBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(type({ account_id: 'number.integer', 'page?': 'number.integer' }))
    .output(AutomationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'name?': type('string').describe('Rule name'),
        'description?': type('string').describe('The description about the automation and actions'),
        'event_name?': type(
          "'conversation_created' | 'conversation_updated' | 'conversation_resolved' | 'message_created'",
        ).describe('The event when you want to execute the automation actions'),
        'active?': type('boolean').describe('Enable/disable automation rule'),
        'actions?': type(type({}))
          .array()
          .describe(
            'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
          ),
        'conditions?': type(type({}))
          .array()
          .describe(
            'Array of conditions on which conversation filter would work, e.g message content contains text help.',
          ),
      }),
    )
    .output(AutomationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .output(AutomationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number.integer',
        'name?': type('string').describe('Rule name'),
        'description?': type('string').describe('The description about the automation and actions'),
        'event_name?': type(
          "'conversation_created' | 'conversation_updated' | 'conversation_resolved' | 'message_created'",
        ).describe('The event when you want to execute the automation actions'),
        'active?': type('boolean').describe('Enable/disable automation rule'),
        'actions?': type(type({}))
          .array()
          .describe(
            'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
          ),
        'conditions?': type(type({}))
          .array()
          .describe(
            'Array of conditions on which conversation filter would work, e.g message content contains text help.',
          ),
      }),
    )
    .output(AutomationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortals: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(PortalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortals: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'color?': type('string').describe('Header color for help-center in hex format'),
        'custom_domain?': type('string').describe('Custom domain to display help center.'),
        'header_text?': type('string').describe('Help center header'),
        'homepage_link?': type('string').describe('link to main dashboard'),
        'name?': type('string').describe('Name for the portal'),
        'page_title?': type('string').describe('Page title for the portal'),
        'slug?': type('string').describe('Slug for the portal to display in link'),
        'archived?': type('boolean').describe('Status to check if portal is live'),
        'config?': type({}).describe('Configuration about supporting locales'),
      }),
    )
    .output(PortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(type({ account_id: 'number.integer', portal_slug: 'string' }))
    .output(PortalItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        portal_slug: 'string',
        'color?': type('string').describe('Header color for help-center in hex format'),
        'custom_domain?': type('string').describe('Custom domain to display help center.'),
        'header_text?': type('string').describe('Help center header'),
        'homepage_link?': type('string').describe('link to main dashboard'),
        'name?': type('string').describe('Name for the portal'),
        'page_title?': type('string').describe('Page title for the portal'),
        'slug?': type('string').describe('Slug for the portal to display in link'),
        'archived?': type('boolean').describe('Status to check if portal is live'),
        'config?': type({}).describe('Configuration about supporting locales'),
      }),
    )
    .output(PortalSingleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugCategories: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        portal_slug: 'string',
        'name?': type('string').describe('The name of the category'),
        'description?': type('string').describe('A description for the category'),
        'position?': type('number.integer').describe(
          'Category position in the portal list to sort',
        ),
        'slug?': type('string').describe('The category slug used in the URL'),
        'locale?': type('string').describe('The locale of the category'),
        'icon?': type('string').describe('The icon of the category as a string (emoji)'),
        'parent_category_id?': type('number.integer').describe(
          'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
        ),
        'associated_category_id?': type('number.integer').describe(
          'To associate similar categories to each other, e.g same category of product documentation in different languages',
        ),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugArticles: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        portal_slug: 'string',
        'title?': type('string').describe('The title of the article'),
        'slug?': type('string').describe('The slug of the article'),
        'position?': type('number.integer').describe('article position in category'),
        'content?': type('string').describe('The text content.'),
        'description?': type('string').describe('The description of the article'),
        'category_id?': type('number.integer').describe('The category id of the article'),
        'author_id?': type('number.integer').describe('The author agent id of the article'),
        'associated_article_id?': type('number.integer').describe(
          'To associate similar articles to each other, e.g to provide the link for the reference.',
        ),
        'status?': type('number.integer').describe(
          'The status of the article. 0 for draft, 1 for published, 2 for archived',
        ),
        'locale?': type('string').describe('The locale of the article'),
        'meta?': type({}).describe('Use for search'),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsMeta: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'status?': "'all' | 'open' | 'resolved' | 'pending' | 'snoozed'",
        'q?': 'string',
        'inbox_id?': 'number.integer',
        'team_id?': 'number.integer',
        'labels?': 'string[]',
      }),
    )
    .output(
      type({
        'meta?': type({
          'mine_count?': 'number',
          'unassigned_count?': 'number',
          'assigned_count?': 'number',
          'all_count?': 'number',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversations: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'assignee_type?': "'me' | 'unassigned' | 'all' | 'assigned'",
        'status?': "'all' | 'open' | 'resolved' | 'pending' | 'snoozed'",
        'sort_by?':
          "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
        'q?': 'string',
        'inbox_id?': 'number.integer',
        'team_id?': 'number.integer',
        'labels?': 'string[]',
        'page?': 'number.integer',
      }),
    )
    .output(ConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversations: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        source_id: type('string').describe('Conversation source id'),
        'inbox_id?': type('number.integer').describe(
          'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
        ),
        'contact_id?': type('number.integer').describe(
          'Contact Id for which conversation is created',
        ),
        'additional_attributes?': type({}).describe(
          'Lets you specify attributes like browser information',
        ),
        'custom_attributes?': type({}).describe(
          'The object to save custom attributes for conversation, accepts custom attributes key and value',
        ),
        'status?': type("'open' | 'resolved' | 'pending'").describe(
          "Specify the conversation whether it's pending, open, closed",
        ),
        'assignee_id?': type('number.integer').describe(
          'Agent Id for assigning a conversation to an agent',
        ),
        'team_id?': type('number.integer').describe(
          'Team Id for assigning a conversation to a team\\',
        ),
        'snoozed_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Snoozed until date time'),
        'message?': type({
          content: type('string').describe('The content of the message'),
          'template_params?': type({
            'name?': type('string').describe('Name of the template'),
            'category?': type('string').describe('Category of the template'),
            'language?': type('string').describe('Language of the template'),
            'processed_params?': type({}).describe(
              'The processed param values for template variables in template',
            ),
          }).describe('The template params for the message in case of whatsapp Channel'),
        }).describe('The initial message to be sent to the conversation'),
      }),
    )
    .output(
      type({
        'id?': type('number').describe('ID of the conversation'),
        'account_id?': type('number').describe('Account Id'),
        'inbox_id?': type('number').describe('ID of the inbox'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsFilter: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'page?': 'number',
        'sort_by?':
          "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
        'payload?': type(
          type({
            'attribute_key?': type('string').describe('filter attribute name'),
            'filter_operator?': type(
              "'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'",
            ).describe('filter operator name'),
            'values?': type('string[]').describe('array of the attribute values to filter'),
            'timezone?': type('string').describe(
              'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
            ),
            'query_operator?': type("'AND' | 'OR'").describe('query operator name'),
          }),
        ).array(),
      }),
    )
    .output(ConversationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(type({ account_id: 'number.integer', conversation_id: 'number.integer' }))
    .output(ConversationShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        'priority?': type("'urgent' | 'high' | 'medium' | 'low' | null").describe(
          'The priority of the conversation. Set to null to clear the priority.',
        ),
        'sla_policy_id?': type('number').describe(
          'The ID of the SLA policy (Available only in Enterprise edition)',
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleStatus: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        status: type("'open' | 'resolved' | 'pending' | 'snoozed'").describe(
          'The status of the conversation',
        ),
        'snoozed_until?': type('number').describe(
          'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
        ),
      }),
    )
    .output(
      type({
        'meta?': type({}),
        'payload?': type({
          'success?': 'boolean',
          'current_status?': "'open' | 'resolved' | 'pending' | 'snoozed'",
          'conversation_id?': 'number',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdTogglePriority: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        'priority?': type("'urgent' | 'high' | 'medium' | 'low' | null").describe(
          'The priority of the conversation. Omit or set to null to clear the priority.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        typing_status: type("'on' | 'off'").describe('Typing status to set.'),
        'is_private?': type('boolean').describe('Whether the typing event is for private notes.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen: t.procedure
    .input(type({ account_id: 'number.integer', conversation_id: 'number.integer' }))
    .output(ConversationShowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdCustomAttributes: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        custom_attributes: type({}).describe(
          'The custom attributes to be set for the conversation',
        ),
        'merge?': type('boolean').describe(
          'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
        ),
      }),
    )
    .output(
      type({
        'custom_attributes?': type({}).describe('The custom attributes of the conversation'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        custom_attributes: type('string[]').describe(
          'The list of custom attribute keys to remove from the conversation',
        ),
      }),
    )
    .output(
      type({
        'custom_attributes?': type({}).describe(
          'The remaining custom attributes of the conversation',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdAssignments: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        'assignee_id?': type('number').describe('Id of the assignee user'),
        'team_id?': type('number').describe(
          'Id of the team. If the assignee_id is present, this param would be ignored',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(type({ account_id: 'number.integer', conversation_id: 'number.integer' }))
    .output(ConversationLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        labels: type('string[]').describe('Array of labels (comma-separated strings)'),
      }),
    )
    .output(ConversationLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdReportingEvents: t.procedure
    .input(type({ account_id: 'number.integer', conversation_id: 'number.integer' }))
    .output(
      type(ReportingEventSchema).array().describe('Array of reporting events for the conversation'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(BrandedEmailLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'branded_email_layout?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          ),
        )
          .or('null')
          .describe(
            'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
          ),
      }),
    )
    .output(BrandedEmailLayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxes: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type({ 'payload?': type(InboxSchema).array().describe('Array of inboxes') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxes: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'name?': type('string').describe('The name of the inbox.'),
        'avatar?': type('File').describe('Image file for avatar.'),
        'greeting_enabled?': type('boolean').describe('Enable greeting message.'),
        'greeting_message?': type('string').describe(
          'Greeting message to send when greeting messages are enabled.',
        ),
        'enable_email_collect?': type('boolean').describe(
          'Enable email collection.\n\nAvailable for: `Website`\n',
        ),
        'csat_survey_enabled?': type('boolean').describe('Enable CSAT survey.'),
        'csat_config?': type({
          'response_window_days?': type('number.integer >= 1').describe(
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          ),
          'display_type?': type("'emoji' | 'star'").describe('Display style for the CSAT survey.'),
          'message?': type('string').describe('Message shown with the CSAT survey.'),
          'button_text?': type('string').describe('Text shown on the CSAT survey button.'),
          'language?': type('string').describe('Language code for the CSAT survey.'),
          'survey_rules?': type({ 'operator?': 'string', 'values?': 'string[]' }).describe(
            'Rules that decide when to show the CSAT survey.',
          ),
        }).describe('CSAT survey configuration.'),
        'enable_auto_assignment?': type('boolean').describe('Enable Auto Assignment.'),
        'working_hours_enabled?': type('boolean').describe('Enable working hours.'),
        'out_of_office_message?': type('string').describe(
          'Out of office message to send outside working hours.',
        ),
        'timezone?': type('string').describe('Timezone of the inbox.'),
        'allow_messages_after_resolved?': type('boolean').describe(
          'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
        ),
        'lock_to_single_conversation?': type('boolean').describe(
          'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
        ),
        'portal_id?': type('number.integer').describe(
          'Id of the help center portal to attach to the inbox.',
        ),
        'sender_name_type?': type("'friendly' | 'professional'").describe(
          'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'business_name?': type('string').describe(
          'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'channel?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(InboxCreateWebWidgetChannelPayloadSchema).and({ type: "'web_widget'" }),
                  ).or(type(InboxCreateApiChannelPayloadSchema).and({ type: "'api'" })),
                ).or(type(InboxCreateEmailChannelPayloadSchema).and({ type: "'email'" })),
              ).or(type(InboxCreateLineChannelPayloadSchema).and({ type: "'line'" })),
            ).or(type(InboxCreateTelegramChannelPayloadSchema).and({ type: "'telegram'" })),
          ).or(type(InboxCreateWhatsappChannelPayloadSchema).and({ type: "'whatsapp'" })),
        ).or(type(InboxCreateSmsChannelPayloadSchema).and({ type: "'sms'" })),
      }),
    )
    .output(InboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(InboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxesId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number',
        'name?': type('string').describe('The name of the inbox.'),
        'avatar?': type('File').describe('Image file for avatar.'),
        'greeting_enabled?': type('boolean').describe('Enable greeting message.'),
        'greeting_message?': type('string').describe(
          'Greeting message to send when greeting messages are enabled.',
        ),
        'enable_email_collect?': type('boolean').describe(
          'Enable email collection.\n\nAvailable for: `Website`\n',
        ),
        'csat_survey_enabled?': type('boolean').describe('Enable CSAT survey.'),
        'csat_config?': type({
          'response_window_days?': type('number.integer >= 1').describe(
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          ),
          'display_type?': type("'emoji' | 'star'").describe('Display style for the CSAT survey.'),
          'message?': type('string').describe('Message shown with the CSAT survey.'),
          'button_text?': type('string').describe('Text shown on the CSAT survey button.'),
          'language?': type('string').describe('Language code for the CSAT survey.'),
          'survey_rules?': type({ 'operator?': 'string', 'values?': 'string[]' }).describe(
            'Rules that decide when to show the CSAT survey.',
          ),
        }).describe('CSAT survey configuration.'),
        'enable_auto_assignment?': type('boolean').describe('Enable Auto Assignment.'),
        'working_hours_enabled?': type('boolean').describe('Enable working hours.'),
        'out_of_office_message?': type('string').describe(
          'Out of office message to send outside working hours.',
        ),
        'timezone?': type('string').describe('Timezone of the inbox.'),
        'allow_messages_after_resolved?': type('boolean').describe(
          'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
        ),
        'lock_to_single_conversation?': type('boolean').describe(
          'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
        ),
        'portal_id?': type('number.integer').describe(
          'Id of the help center portal to attach to the inbox.',
        ),
        'sender_name_type?': type("'friendly' | 'professional'").describe(
          'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'business_name?': type('string').describe(
          'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'branded_email_layout?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          ),
        )
          .or('null')
          .describe(
            'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
          ),
        'channel?': type(
          type(
            type(
              type(
                type(
                  type(InboxUpdateWebWidgetChannelPayloadSchema).or(
                    InboxUpdateApiChannelPayloadSchema,
                  ),
                ).or(InboxUpdateEmailChannelPayloadSchema),
              ).or(InboxUpdateLineChannelPayloadSchema),
            ).or(InboxUpdateTelegramChannelPayloadSchema),
          ).or(InboxUpdateWhatsappChannelPayloadSchema),
        ).or(InboxUpdateSmsChannelPayloadSchema),
      }),
    )
    .output(InboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesIdMessageTemplates: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number', 'name?': 'string' }))
    .output(
      type({
        'payload?': type('unknown[]').describe(
          'Native or Twilio WhatsApp message templates available for the inbox',
        ),
        'meta?': type({
          'last_sync_attempt_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Time when template synchronization was last attempted'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesIdAgentBot: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxesIdSetAgentBot: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number',
        agent_bot: type('number').describe('Agent bot ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxMembersInboxId: t.procedure
    .input(type({ account_id: 'number.integer', inbox_id: 'number.integer' }))
    .output(type({ 'payload?': type(AgentSchema).array().describe('Array of all active agents') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        inbox_id: type('number.integer').describe('The ID of the inbox'),
        user_ids: type('number.integer[]').describe('IDs of users to be added to the inbox'),
      }),
    )
    .output(type({ 'payload?': type(AgentSchema).array().describe('Array of all active agents') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        inbox_id: type('string').describe('The ID of the inbox'),
        user_ids: type('number.integer[]').describe('IDs of users to be deleted from the inbox'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        inbox_id: type('string').describe('The ID of the inbox'),
        user_ids: type('number.integer[]').describe('IDs of users to be added to the inbox'),
      }),
    )
    .output(type({ 'payload?': type(AgentSchema).array().describe('Array of all active agents') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabels: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type({ 'payload?': type(LabelSchema).array().describe('Array of labels') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdLabels: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'title?': type('string').describe('The label title'),
        'description?': type('string').describe('A short description for the label'),
        'color?': type('string').describe('Hex color code for the label'),
        'show_on_sidebar?': type('boolean').describe(
          'Whether the label should appear in the sidebar',
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabelsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdLabelsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdLabelsId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        id: 'number',
        'title?': type('string').describe('The label title'),
        'description?': type('string').describe('A short description for the label'),
        'color?': type('string').describe('Hex color code for the label'),
        'show_on_sidebar?': type('boolean').describe(
          'Whether the label should appear in the sidebar',
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        'after?': 'number.integer',
        'before?': 'number.integer',
      }),
    )
    .output(
      type({
        'meta?': type({
          'labels?': 'string[]',
          'additional_attributes?': type({}),
          'contact?': ContactSchema,
          'assignee?': AgentSchema,
          'agent_last_seen_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'assignee_last_seen_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        }),
        'payload?': type(MessageSchema).array().describe('Array of messages'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        content: type('string').describe('The content of the message'),
        'message_type?': type("'outgoing' | 'incoming'").describe('The type of the message'),
        'private?': type('boolean').describe('Flag to identify if it is a private note'),
        'content_type?': type(
          "'text' | 'input_email' | 'cards' | 'input_select' | 'form' | 'article'",
        ).describe('Content type of the message'),
        'content_attributes?': type({}).describe(
          'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
        ),
        'source_id?': type('string').describe(
          'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
        ),
        'sender_type?': type("'AgentBot'").describe(
          'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
        ),
        'sender_id?': type('number.integer').describe(
          'Agent bot ID when `sender_type` is `AgentBot`.',
        ),
        'echo_id?': type('string').describe(
          'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
        ),
        'campaign_id?': type('number.integer').describe(
          'The campaign id to which the message belongs',
        ),
        'template_params?': type({
          name: type('string').describe(
            'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
          ),
          category: type(
            "'UTILITY' | 'MARKETING' | 'SHIPPING_UPDATE' | 'TICKET_UPDATE' | 'ISSUE_RESOLUTION'",
          ).describe('Category of the template'),
          language: type('string').describe('Language code of the template (BCP 47 format)'),
          'content_mode?': type("'raw_template' | 'rendered'").describe(
            'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
          ),
          processed_params: type({
            'body?': type({ '[string]': 'string' }).describe(
              'Body component parameters with variable placeholders',
            ),
            'header?': type({
              'media_url?': type('string.url').describe(
                'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
              ),
              'media_type?': type("'image' | 'video' | 'document'").describe(
                'Type of media for the header',
              ),
            }).describe('Header component parameters for media templates'),
            'buttons?': type(
              type({
                'type?': type("'url' | 'copy_code'").describe('Type of button parameter'),
                'parameter?': type('string').describe('Dynamic parameter value for the button'),
              }),
            )
              .array()
              .describe('Button component parameters for interactive templates'),
          }).describe('Processed template parameters organized by component type'),
        }).describe('WhatsApp template parameters for sending structured messages'),
      }),
    )
    .output(type(GenericIdSchema).and(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        message_id: 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        conversation_id: 'number.integer',
        message_id: 'number.integer',
        status: type("'sent' | 'delivered' | 'read' | 'failed'").describe(
          'The new status of the message',
        ),
        'external_error?': type('string').describe(
          'Error description, stored only when status is failed',
        ),
      }),
    )
    .output(type(GenericIdSchema).and(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdIntegrationsApps: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(
      type({
        'payload?': type(IntegrationsAppSchema).array().describe('Array of Integration apps'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdIntegrationsHooks: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'app_id?': type('number.integer').describe(
          'The ID of app for which integration hook is being created',
        ),
        'inbox_id?': type('number.integer').describe('The inbox ID, if the hook is an inbox hook'),
        'status?': type('number.integer').describe(
          'The status of the integration (0 for inactive, 1 for active)',
        ),
        'settings?': type({}).describe('The settings required by the integration'),
      }),
    )
    .output(IntegrationsHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(type({ account_id: 'number.integer', hook_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        hook_id: 'number.integer',
        'status?': type('number.integer').describe(
          'The status of the integration (0 for inactive, 1 for active)',
        ),
        'settings?': type({}).describe('The settings required by the integration'),
      }),
    )
    .output(IntegrationsHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Profile: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Profile: t.procedure
    .input(
      type({
        profile: type({
          'name?': 'string',
          'email?': 'string',
          'display_name?': 'string',
          'message_signature?': 'string',
          'phone_number?': 'string',
          'current_password?': 'string',
          'password?': 'string',
          'password_confirmation?': 'string',
          'ui_settings?': type({}),
        }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeams: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(TeamSchema).array().describe('Array of teams'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeams: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'name?': type('string').describe('The name of the team'),
        'description?': type('string').describe('The description of the team'),
        'allow_auto_assign?': type('boolean').describe(
          'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
        ),
        'icon?': type('string').describe('An emoji or icon shown next to the team'),
        'icon_color?': type('string').describe('The color used for the team icon'),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(type({ account_id: 'number.integer', team_id: 'number.integer' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(type({ account_id: 'number.integer', team_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        team_id: 'number.integer',
        'name?': type('string').describe('The name of the team'),
        'description?': type('string').describe('The description of the team'),
        'allow_auto_assign?': type('boolean').describe(
          'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
        ),
        'icon?': type('string').describe('An emoji or icon shown next to the team'),
        'icon_color?': type('string').describe('The color used for the team icon'),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(type({ account_id: 'number.integer', team_id: 'number.integer' }))
    .output(type(AgentSchema).array().describe('Array of all agents in the team'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        team_id: 'number.integer',
        user_ids: type('number.integer[]').describe('IDs of users to be added to the team'),
      }),
    )
    .output(type(AgentSchema).array().describe('Array of all active agents'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        team_id: 'number.integer',
        user_ids: type('number.integer[]').describe('IDs of users to be deleted from the team'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        team_id: 'number.integer',
        user_ids: type('number.integer[]').describe('IDs of users to be added to the team'),
      }),
    )
    .output(type(AgentSchema).array().describe('Array of all agents in the team'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'filter_type?': "'conversation' | 'contact' | 'report'",
      }),
    )
    .output(type(CustomFilterSchema).array().describe('Array of custom filters'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'filter_type?': "'conversation' | 'contact' | 'report'",
        'name?': type('string').describe('The name of the custom filter'),
        'type?': type("'conversation' | 'contact' | 'report'").describe(
          'The description about the custom filter',
        ),
        'query?': type({}).describe('A query that needs to be saved as a custom filter'),
      }),
    )
    .output(CustomFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(type({ account_id: 'number.integer', custom_filter_id: 'number.integer' }))
    .output(CustomFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(type({ account_id: 'number.integer', custom_filter_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        custom_filter_id: 'number.integer',
        'name?': type('string').describe('The name of the custom filter'),
        'type?': type("'conversation' | 'contact' | 'report'").describe(
          'The description about the custom filter',
        ),
        'query?': type({}).describe('A query that needs to be saved as a custom filter'),
      }),
    )
    .output(CustomFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdWebhooks: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(WebhookSchema).array().describe('Array of webhook objects'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdWebhooks: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'url?': type('string').describe('The url where the events should be sent'),
        'name?': type('string').describe('The name of the webhook'),
        'subscriptions?': type(
          "'conversation_created' | 'conversation_status_changed' | 'conversation_updated' | 'message_created' | 'message_updated' | 'contact_created' | 'contact_updated' | 'webwidget_triggered' | 'conversation_typing_on' | 'conversation_typing_off' | 'article_created' | 'article_updated' | 'article_deleted'",
        )
          .array()
          .describe('The events you want to subscribe to.'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(type({ account_id: 'number.integer', webhook_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        webhook_id: 'number.integer',
        'url?': type('string').describe('The url where the events should be sent'),
        'name?': type('string').describe('The name of the webhook'),
        'subscriptions?': type(
          "'conversation_created' | 'conversation_status_changed' | 'conversation_updated' | 'message_created' | 'message_updated' | 'contact_created' | 'contact_updated' | 'webwidget_triggered' | 'conversation_typing_on' | 'conversation_typing_off' | 'article_created' | 'article_updated' | 'article_deleted'",
        )
          .array()
          .describe('The events you want to subscribe to.'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdReportingEvents: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'page?': 'number.integer',
        'since?': 'string',
        'until?': 'string',
        'inbox_id?': 'number',
        'user_id?': 'number',
        'name?': 'string',
      }),
    )
    .output(ReportingEventsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReports: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        metric:
          "'conversations_count' | 'incoming_messages_count' | 'outgoing_messages_count' | 'avg_first_response_time' | 'avg_resolution_time' | 'resolutions_count'",
        type: "'account' | 'agent' | 'inbox' | 'label' | 'team'",
        'id?': 'string',
        'since?': 'string',
        'until?': 'string',
      }),
    )
    .output(
      type(type({ 'value?': 'string', 'timestamp?': 'number' }))
        .array()
        .describe('Array of date based conversation statistics'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsSummary: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        type: "'account' | 'agent' | 'inbox' | 'label' | 'team'",
        'id?': 'string',
        'since?': 'string',
        'until?': 'string',
      }),
    )
    .output(AccountSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(type({ account_id: 'number.integer', type: "'account'" }))
    .output(
      type({ 'open?': 'number', 'unattended?': 'number', 'unassigned?': 'number' }).describe(
        'Object of account conversation metrics',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(type({ account_id: 'number.integer', type: "'agent'", 'user_id?': 'string' }))
    .output(
      type(AgentConversationMetricsSchema)
        .array()
        .describe('Array of agent based conversation metrics'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsChannel: t.procedure
    .input(type({ account_id: 'number.integer', 'since?': 'string', 'until?': 'string' }))
    .output(ChannelSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsInbox: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'since?': 'string',
        'until?': 'string',
        'business_hours?': 'boolean',
      }),
    )
    .output(InboxSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsAgent: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'since?': 'string',
        'until?': 'string',
        'business_hours?': 'boolean',
      }),
    )
    .output(AgentSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsTeam: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'since?': 'string',
        'until?': 'string',
        'business_hours?': 'boolean',
      }),
    )
    .output(TeamSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsFirstResponseTimeDistribution: t.procedure
    .input(type({ account_id: 'number.integer', 'since?': 'string', 'until?': 'string' }))
    .output(FirstResponseTimeDistributionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsInboxLabelMatrix: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'since?': 'string',
        'until?': 'string',
        'inbox_ids?': 'number.integer[]',
        'label_ids?': 'number.integer[]',
      }),
    )
    .output(InboxLabelMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsOutgoingMessagesCount: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'since?': 'string',
        'until?': 'string',
        group_by: "'agent' | 'team' | 'inbox' | 'label'",
      }),
    )
    .output(OutgoingMessagesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaigns: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(CampaignSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCampaigns: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        campaign: type(
          type(CampaignFieldsSchema).and(
            type({ title: 'unknown', inbox_id: 'unknown', message: 'unknown' }),
          ),
        )
          .and(
            type(
              type(
                type({ trigger_rules: type({ url: 'string.url' }) }).describe(
                  'For a Website inbox, supply URL trigger rules. An audience is not required.',
                ),
              ).or(
                type({ audience: 'unknown' }).describe(
                  'For an SMS or Twilio SMS inbox, supply at least one audience label.',
                ),
              ),
            ).or(
              type({ audience: 'unknown', template_params: 'unknown' }).describe(
                'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
              ),
            ),
          )
          .describe(
            'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
          ),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(type({ account_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      type({ account_id: 'number.integer', id: 'number.integer', campaign: CampaignFieldsSchema }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
