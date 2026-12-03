import { t, type UnwrapSchema } from 'elysia'
import {
  AgentSchema,
  AgentBotSchema,
  AgentConversationMetricsSchema,
  AuditLogSchema,
  CampaignSchema,
  CannedResponseSchema,
  ContactSchema,
  CustomAttributeSchema,
  CustomFilterSchema,
  GenericIdSchema,
  InboxSchema,
  IntegrationsAppSchema,
  LabelSchema,
  MessageSchema,
  ReportingEventSchema,
  TeamSchema,
  WebhookSchema,
} from '../../components/schemas'

export const ApiModel = {
  getAccountDetailsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateAccountParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getAccountAuditLogsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getAccountAuditLogsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    q: t.Optional(t.String()),
    types: t.Optional(t.Array(t.String({ example: 'Inbox' }))),
    since: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1755388800 })),
    until: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1755993599 })),
    sort: t.Optional(t.UnionEnum(['desc', 'asc'], { default: 'desc' })),
  }),
  getAccountAuditLogsResponse200: t.Object({
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 25,
        description: 'Number of items per page',
      }),
    ),
    total_entries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'Total number of audit log entries',
      }),
    ),
    current_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Current page number' }),
    ),
    audit_logs: t.Optional(t.Array(AuditLogSchema, { description: 'Array of audit log entries' })),
  }),
  listAllAccountAgentBotsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllAccountAgentBotsResponse200: t.Array(AgentBotSchema, {
    description: 'Array of agent bots',
  }),
  createAnAccountAgentBotParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getDetailsOfASingleAccountAgentBotParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAnAccountAgentBotParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAnAccountAgentBotParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountAgentsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getAccountAgentsResponse200: t.Array(AgentSchema, { description: 'Array of all active agents' }),
  addNewAgentToAccountParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAgentFromAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAgentInAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountCannedResponseParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountCannedResponseResponse200: t.Array(CannedResponseSchema, {
    description: 'Array of all canned responses',
  }),
  addNewCannedResponseToAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteCannedResponseFromAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateCannedResponseInAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountCustomAttributeParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountCustomAttributeQuery: t.Object({
    attribute_model: t.UnionEnum(['0', '1'], { default: undefined }),
  }),
  getAccountCustomAttributeResponse200: t.Array(CustomAttributeSchema, {
    description: 'Array of all custom attributes',
  }),
  addNewCustomAttributeToAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getDetailsOfASingleCustomAttributeParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteCustomAttributeFromAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateCustomAttributeInAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  contactListParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  contactListQuery: t.Object({
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          'email',
          'phone_number',
          'last_activity_at',
          '-name',
          '-email',
          '-phone_number',
          '-last_activity_at',
        ],
        { default: undefined },
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  contactCreateParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  contactDetailsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactUpdateParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactDeleteParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactConversationsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  listAllLabelsOfAContactParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactAddLabelsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactAddLabelsBody: t.Object({
    labels: t.Array(t.String(), {
      example: ['support', 'billing'],
      description: 'Array of labels (comma-separated strings)',
    }),
  }),
  contactSearchParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  contactSearchQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          'email',
          'phone_number',
          'last_activity_at',
          '-name',
          '-email',
          '-phone_number',
          '-last_activity_at',
        ],
        { default: undefined },
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  contactFilterParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  contactFilterQuery: t.Object({ page: t.Optional(t.Number()) }),
  contactFilterBody: t.Object({
    payload: t.Optional(
      t.Array(
        t.Object({
          attribute_key: t.Optional(t.String({ description: 'filter attribute name' })),
          filter_operator: t.Optional(
            t.UnionEnum(['equal_to', 'not_equal_to', 'contains', 'does_not_contain'], {
              description: 'filter operator name',
              default: undefined,
            }),
          ),
          values: t.Optional(
            t.Array(t.String(), { description: 'array of the attribute values to filter' }),
          ),
          timezone: t.Optional(
            t.String({
              example: 'America/Sao_Paulo',
              description:
                'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
            }),
          ),
          query_operator: t.Optional(
            t.UnionEnum(['AND', 'OR'], { description: 'query operator name', default: undefined }),
          ),
        }),
        {
          example: [
            {
              attribute_key: 'name',
              filter_operator: 'equal_to',
              values: ['en'],
              query_operator: 'AND',
            },
            {
              attribute_key: 'country_code',
              filter_operator: 'equal_to',
              values: ['us'],
              query_operator: null,
            },
          ],
        },
      ),
    ),
  }),
  contactInboxCreationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactInboxCreationBody: t.Object({
    inbox_id: t.Number({ example: 1, description: 'The ID of the inbox' }),
    source_id: t.Optional(t.String({ description: 'Contact Inbox Source Id' })),
  }),
  contactableInboxesGetParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  contactExportCreateParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  contactExportCreateBody: t.Object(
    {
      column_names: t.Optional(
        t.Array(t.String(), {
          description: 'Contact column names to export. Omitted or empty uses the default columns.',
          default: ['id', 'name', 'email', 'phone_number', 'labels'],
        }),
      ),
      payload: t.Optional(
        t.Array(
          t.Object(
            {
              attribute_key: t.String(),
              attribute_model: t.Optional(t.Union([t.String(), t.Null()])),
              filter_operator: t.String(),
              query_operator: t.Optional(t.Union([t.String(), t.Null()])),
              custom_attribute_type: t.Optional(t.Union([t.String(), t.Null()])),
              values: t.Array(t.Union([t.String(), t.Number(), t.Boolean()]), {
                description:
                  'Values must match the selected attribute and operator; text attributes require strings.',
              }),
              timezone: t.Optional(
                t.String({ description: 'IANA timezone for date filters. Omit to use UTC.' }),
              ),
            },
            { additionalProperties: false },
          ),
          {
            description:
              'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
          },
        ),
      ),
      label: t.Optional(
        t.String({
          description:
            'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
        }),
      ),
      scope_name: t.Optional(
        t.String({ description: 'Display name for the selection. Does not filter contacts.' }),
      ),
    },
    { additionalProperties: false },
  ),
  contactExportCreateResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String({ example: 'Contacts - 2026-11-09' }),
    data_type: t.Literal('contacts'),
    status: t.UnionEnum(['pending', 'processing', 'completed', 'failed'], { default: undefined }),
    export_options: t.Object(
      {},
      {
        description:
          'Validated body options with default columns filled in and duplicate columns removed.',
      },
    ),
    processed_records: t.Integer({ maximum: 9007199254740991 }),
    total_records: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    error_message: t.Optional(t.Union([t.String(), t.Null()])),
    initiated_by: t.Optional(
      t.Union([
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          name: t.Optional(t.String()),
          email: t.Optional(t.String()),
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(t.Date()),
    updated_at: t.Optional(t.Date()),
    started_at: t.Optional(t.Union([t.Date(), t.Null()])),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()])),
    artifacts_expired_at: t.Optional(t.Union([t.Date(), t.Null()])),
    stalled: t.Optional(t.Boolean()),
    downloadable: t.Boolean(),
    can_rerun: t.Optional(t.Boolean()),
  }),
  contactExportCreateResponse422: t.Object({
    message: t.String({ example: 'Unsupported export options: unexpected.' }),
  }),
  contactMergeParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  contactMergeBody: t.Object({
    base_contact_id: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'ID of the contact that will remain after the merge and receive all data',
    }),
    mergee_contact_id: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'ID of the contact that will be merged into the base contact and deleted',
    }),
  }),
  getAccountAutomationRuleParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountAutomationRuleQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  addNewAutomationRuleToAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getDetailsOfASingleAutomationRuleParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAutomationRuleFromAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAutomationRuleInAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPortalParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  addNewPortalToAccountParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getDetailsOfASinglePortalParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    portal_slug: t.String(),
  }),
  updatePortalToAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    portal_slug: t.String(),
  }),
  addNewCategoryToAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    portal_slug: t.String(),
  }),
  addNewArticleToAccountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    portal_slug: t.String(),
  }),
  conversationListMetaParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  conversationListMetaQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['all', 'open', 'resolved', 'pending', 'snoozed'], { default: 'open' }),
    ),
    q: t.Optional(t.String()),
    inbox_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    team_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    labels: t.Optional(t.Array(t.String())),
  }),
  conversationListMetaResponse200: t.Object({
    meta: t.Optional(
      t.Object({
        mine_count: t.Optional(t.Number()),
        unassigned_count: t.Optional(t.Number()),
        assigned_count: t.Optional(t.Number()),
        all_count: t.Optional(t.Number()),
      }),
    ),
  }),
  conversationListParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  conversationListQuery: t.Object({
    assignee_type: t.Optional(
      t.UnionEnum(['me', 'unassigned', 'all', 'assigned'], { default: 'all' }),
    ),
    status: t.Optional(
      t.UnionEnum(['all', 'open', 'resolved', 'pending', 'snoozed'], { default: 'open' }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'last_activity_at_asc',
          'last_activity_at_desc',
          'last_message_at_desc',
          'last_message_at_asc',
          'created_at_asc',
          'created_at_desc',
          'priority_asc',
          'priority_desc',
          'waiting_since_asc',
          'waiting_since_desc',
          'priority_desc_created_at_asc',
          'unread',
        ],
        { default: 'last_activity_at_desc' },
      ),
    ),
    q: t.Optional(t.String()),
    inbox_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    team_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    labels: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  newConversationParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  newConversationResponse200: t.Object({
    id: t.Optional(t.Number({ description: 'ID of the conversation' })),
    account_id: t.Optional(t.Number({ description: 'Account Id' })),
    inbox_id: t.Optional(t.Number({ description: 'ID of the inbox' })),
  }),
  conversationFilterParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  conversationFilterQuery: t.Object({
    page: t.Optional(t.Number()),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'last_activity_at_asc',
          'last_activity_at_desc',
          'last_message_at_desc',
          'last_message_at_asc',
          'created_at_asc',
          'created_at_desc',
          'priority_asc',
          'priority_desc',
          'waiting_since_asc',
          'waiting_since_desc',
          'priority_desc_created_at_asc',
          'unread',
        ],
        { default: 'last_activity_at_desc' },
      ),
    ),
  }),
  conversationFilterBody: t.Object({
    payload: t.Optional(
      t.Array(
        t.Object({
          attribute_key: t.Optional(t.String({ description: 'filter attribute name' })),
          filter_operator: t.Optional(
            t.UnionEnum(['equal_to', 'not_equal_to', 'contains', 'does_not_contain'], {
              description: 'filter operator name',
              default: undefined,
            }),
          ),
          values: t.Optional(
            t.Array(t.String(), { description: 'array of the attribute values to filter' }),
          ),
          timezone: t.Optional(
            t.String({
              example: 'America/Sao_Paulo',
              description:
                'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
            }),
          ),
          query_operator: t.Optional(
            t.UnionEnum(['AND', 'OR'], { description: 'query operator name', default: undefined }),
          ),
        }),
        {
          example: [
            {
              attribute_key: 'browser_language',
              filter_operator: 'not_equal_to',
              values: ['en'],
              query_operator: 'AND',
            },
            {
              attribute_key: 'status',
              filter_operator: 'equal_to',
              values: ['pending'],
              query_operator: null,
            },
          ],
        },
      ),
    ),
  }),
  getDetailsOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateConversationBody: t.Object({
    priority: t.Optional(
      t.Union([
        t.Union(
          [t.Literal('urgent'), t.Literal('high'), t.Literal('medium'), t.Literal('low'), t.Null()],
          {
            example: 'high',
            description: 'The priority of the conversation. Set to null to clear the priority.',
          },
        ),
        t.Null(),
      ]),
    ),
    sla_policy_id: t.Optional(
      t.Number({
        example: 1,
        description: 'The ID of the SLA policy (Available only in Enterprise edition)',
      }),
    ),
  }),
  updateConversationResponse422: t.Object({ error: t.String() }),
  toggleStatusOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  toggleStatusOfAConversationBody: t.Object({
    status: t.UnionEnum(['open', 'resolved', 'pending', 'snoozed'], {
      example: 'open',
      description: 'The status of the conversation',
      default: undefined,
    }),
    snoozed_until: t.Optional(
      t.Number({
        example: 1757506877,
        description:
          'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
      }),
    ),
  }),
  toggleStatusOfAConversationResponse200: t.Object({
    meta: t.Optional(t.Object({})),
    payload: t.Optional(
      t.Object({
        success: t.Optional(t.Boolean()),
        current_status: t.Optional(
          t.UnionEnum(['open', 'resolved', 'pending', 'snoozed'], { default: undefined }),
        ),
        conversation_id: t.Optional(t.Number()),
      }),
    ),
  }),
  togglePriorityOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  togglePriorityOfAConversationBody: t.Object({
    priority: t.Optional(
      t.Union([
        t.Union(
          [t.Literal('urgent'), t.Literal('high'), t.Literal('medium'), t.Literal('low'), t.Null()],
          {
            example: 'high',
            description:
              'The priority of the conversation. Omit or set to null to clear the priority.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  togglePriorityOfAConversationResponse422: t.Object({ error: t.String() }),
  toggleTypingStatusOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  toggleTypingStatusOfAConversationBody: t.Object({
    typing_status: t.UnionEnum(['on', 'off'], {
      example: 'on',
      description: 'Typing status to set.',
      default: undefined,
    }),
    is_private: t.Optional(
      t.Boolean({ example: false, description: 'Whether the typing event is for private notes.' }),
    ),
  }),
  conversationUpdateLastSeenParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateCustomAttributesOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateCustomAttributesOfAConversationBody: t.Object({
    custom_attributes: t.Object(
      {},
      {
        example: { order_id: '12345', previous_conversation: '67890' },
        description: 'The custom attributes to be set for the conversation',
      },
    ),
    merge: t.Optional(
      t.Boolean({
        description:
          'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
        default: false,
      }),
    ),
  }),
  updateCustomAttributesOfAConversationResponse200: t.Object({
    custom_attributes: t.Optional(
      t.Object({}, { description: 'The custom attributes of the conversation' }),
    ),
  }),
  destroyCustomAttributesOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  destroyCustomAttributesOfAConversationBody: t.Object({
    custom_attributes: t.Array(t.String(), {
      example: ['order_id', 'previous_conversation'],
      description: 'The list of custom attribute keys to remove from the conversation',
    }),
  }),
  destroyCustomAttributesOfAConversationResponse200: t.Object({
    custom_attributes: t.Optional(
      t.Object({}, { description: 'The remaining custom attributes of the conversation' }),
    ),
  }),
  assignAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  assignAConversationBody: t.Object({
    assignee_id: t.Optional(t.Number({ example: 1, description: 'Id of the assignee user' })),
    team_id: t.Optional(
      t.Number({
        example: 1,
        description: 'Id of the team. If the assignee_id is present, this param would be ignored',
      }),
    ),
  }),
  listAllLabelsOfAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  conversationAddLabelsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  conversationAddLabelsBody: t.Object({
    labels: t.Array(t.String(), {
      example: ['support', 'billing'],
      description: 'Array of labels (comma-separated strings)',
    }),
  }),
  getConversationReportingEventsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConversationReportingEventsResponse200: t.Array(ReportingEventSchema, {
    description: 'Array of reporting events for the conversation',
  }),
  getAccountBrandedEmailLayoutParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAccountBrandedEmailLayoutParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAllInboxesParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllInboxesResponse200: t.Object({
    payload: t.Optional(t.Array(InboxSchema, { description: 'Array of inboxes' })),
  }),
  inboxCreationParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  GetInboxParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  updateInboxParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  listWhatsappMessageTemplatesParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  listWhatsappMessageTemplatesQuery: t.Object({ name: t.Optional(t.String()) }),
  listWhatsappMessageTemplatesResponse200: t.Object({
    payload: t.Optional(
      t.Array(t.Object({}), {
        description: 'Native or Twilio WhatsApp message templates available for the inbox',
      }),
    ),
    meta: t.Optional(
      t.Object({
        last_sync_attempt_at: t.Optional(
          t.Union([
            t.Date({ description: 'Time when template synchronization was last attempted' }),
            t.Null(),
          ]),
        ),
      }),
    ),
  }),
  getInboxAgentBotParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  updateAgentBotParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  updateAgentBotBody: t.Object({
    agent_bot: t.Number({ example: 1, description: 'Agent bot ID' }),
  }),
  getInboxMembersParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    inbox_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getInboxMembersResponse200: t.Object({
    payload: t.Optional(t.Array(AgentSchema, { description: 'Array of all active agents' })),
  }),
  addNewAgentToInboxParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  addNewAgentToInboxBody: t.Object({
    inbox_id: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of the inbox',
    }),
    user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1],
      description: 'IDs of users to be added to the inbox',
    }),
  }),
  addNewAgentToInboxResponse200: t.Object({
    payload: t.Optional(t.Array(AgentSchema, { description: 'Array of all active agents' })),
  }),
  deleteAgentInInboxParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAgentInInboxBody: t.Object({
    inbox_id: t.String({ description: 'The ID of the inbox' }),
    user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'IDs of users to be deleted from the inbox',
    }),
  }),
  updateAgentsInInboxParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateAgentsInInboxBody: t.Object({
    inbox_id: t.String({ example: 1, description: 'The ID of the inbox' }),
    user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1],
      description: 'IDs of users to be added to the inbox',
    }),
  }),
  updateAgentsInInboxResponse200: t.Object({
    payload: t.Optional(t.Array(AgentSchema, { description: 'Array of all active agents' })),
  }),
  listAllLabelsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllLabelsResponse200: t.Object({
    payload: t.Optional(t.Array(LabelSchema, { description: 'Array of labels' })),
  }),
  createALabelParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getDetailsOfASingleLabelParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  deleteALabelParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  updateALabelParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Number(),
  }),
  listAllMessagesParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAllMessagesQuery: t.Object({
    after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAllMessagesResponse200: t.Object({
    meta: t.Optional(
      t.Object({
        labels: t.Optional(t.Array(t.String())),
        additional_attributes: t.Optional(t.Object({})),
        contact: t.Optional(ContactSchema),
        assignee: t.Optional(AgentSchema),
        agent_last_seen_at: t.Optional(t.Union([t.Date(), t.Null()])),
        assignee_last_seen_at: t.Optional(t.Union([t.Date(), t.Null()])),
      }),
    ),
    payload: t.Optional(t.Array(MessageSchema, { description: 'Array of messages' })),
  }),
  createANewMessageInAConversationParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  createANewMessageInAConversationResponse200: t.Intersect([GenericIdSchema, MessageSchema]),
  deleteAMessageParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
    message_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateMessageStatusParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
    message_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateMessageStatusBody: t.Object({
    status: t.UnionEnum(['sent', 'delivered', 'read', 'failed'], {
      description: 'The new status of the message',
      default: undefined,
    }),
    external_error: t.Optional(
      t.String({ description: 'Error description, stored only when status is failed' }),
    ),
  }),
  updateMessageStatusResponse200: t.Intersect([GenericIdSchema, MessageSchema]),
  getDetailsOfAllIntegrationsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getDetailsOfAllIntegrationsResponse200: t.Object({
    payload: t.Optional(
      t.Array(IntegrationsAppSchema, { description: 'Array of Integration apps' }),
    ),
  }),
  createAnIntegrationHookParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAnIntegrationHookParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    hook_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAnIntegrationsHookParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    hook_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateProfileBody: t.Object({
    profile: t.Object({
      name: t.Optional(t.String()),
      email: t.Optional(t.String()),
      display_name: t.Optional(t.String()),
      message_signature: t.Optional(t.String()),
      phone_number: t.Optional(t.String()),
      current_password: t.Optional(t.String()),
      password: t.Optional(t.String()),
      password_confirmation: t.Optional(t.String()),
      ui_settings: t.Optional(t.Object({})),
    }),
  }),
  listAllTeamsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllTeamsResponse200: t.Array(TeamSchema, { description: 'Array of teams' }),
  createATeamParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getDetailsOfASingleTeamParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteATeamParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateATeamParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTeamMembersParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTeamMembersResponse200: t.Array(AgentSchema, {
    description: 'Array of all agents in the team',
  }),
  addNewAgentToTeamParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  addNewAgentToTeamBody: t.Object({
    user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1],
      description: 'IDs of users to be added to the team',
    }),
  }),
  addNewAgentToTeamResponse200: t.Array(AgentSchema, { description: 'Array of all active agents' }),
  deleteAgentInTeamParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAgentInTeamBody: t.Object({
    user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'IDs of users to be deleted from the team',
    }),
  }),
  updateAgentsInTeamParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAgentsInTeamBody: t.Object({
    user_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1],
      description: 'IDs of users to be added to the team',
    }),
  }),
  updateAgentsInTeamResponse200: t.Array(AgentSchema, {
    description: 'Array of all agents in the team',
  }),
  listAllFiltersParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllFiltersQuery: t.Object({
    filter_type: t.Optional(
      t.UnionEnum(['conversation', 'contact', 'report'], { default: undefined }),
    ),
  }),
  listAllFiltersResponse200: t.Array(CustomFilterSchema, {
    description: 'Array of custom filters',
  }),
  createACustomFilterParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  createACustomFilterQuery: t.Object({
    filter_type: t.Optional(
      t.UnionEnum(['conversation', 'contact', 'report'], { default: undefined }),
    ),
  }),
  getDetailsOfASingleCustomFilterParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    custom_filter_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteACustomFilterParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    custom_filter_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateACustomFilterParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    custom_filter_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAllWebhooksParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllWebhooksResponse200: t.Array(WebhookSchema, { description: 'Array of webhook objects' }),
  createAWebhookParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAWebhookParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    webhook_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAWebhookResponse401: t.Object({}),
  updateAWebhookParams: t.Object({
    webhook_id: t.Integer({ maximum: 9007199254740991 }),
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountReportingEventsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountReportingEventsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
    inbox_id: t.Optional(t.Number()),
    user_id: t.Optional(t.Number()),
    name: t.Optional(t.String()),
  }),
  listAllConversationStatisticsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAllConversationStatisticsQuery: t.Object({
    metric: t.UnionEnum(
      [
        'conversations_count',
        'incoming_messages_count',
        'outgoing_messages_count',
        'avg_first_response_time',
        'avg_resolution_time',
        'resolutions_count',
      ],
      { default: undefined },
    ),
    type: t.UnionEnum(['account', 'agent', 'inbox', 'label', 'team'], { default: undefined }),
    id: t.Optional(t.String()),
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
  }),
  listAllConversationStatisticsResponse200: t.Array(
    t.Object({ value: t.Optional(t.String()), timestamp: t.Optional(t.Number()) }),
    { description: 'Array of date based conversation statistics' },
  ),
  listAllConversationStatisticsSummaryParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAllConversationStatisticsSummaryQuery: t.Object({
    type: t.UnionEnum(['account', 'agent', 'inbox', 'label', 'team'], { default: undefined }),
    id: t.Optional(t.String()),
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
  }),
  getAccountConversationMetricsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccountConversationMetricsQuery: t.Object({ type: t.Literal('account') }),
  getAccountConversationMetricsResponse200: t.Object(
    {
      open: t.Optional(t.Number()),
      unattended: t.Optional(t.Number()),
      unassigned: t.Optional(t.Number()),
    },
    { description: 'Object of account conversation metrics' },
  ),
  getAgentConversationMetricsParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAgentConversationMetricsQuery: t.Object({
    type: t.Literal('agent'),
    user_id: t.Optional(t.String()),
  }),
  getAgentConversationMetricsResponse200: t.Array(AgentConversationMetricsSchema, {
    description: 'Array of agent based conversation metrics',
  }),
  getChannelSummaryReportParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getChannelSummaryReportQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
  }),
  getInboxSummaryReportParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getInboxSummaryReportQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
    business_hours: t.Optional(t.Boolean()),
  }),
  getAgentSummaryReportParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getAgentSummaryReportQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
    business_hours: t.Optional(t.Boolean()),
  }),
  getTeamSummaryReportParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getTeamSummaryReportQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
    business_hours: t.Optional(t.Boolean()),
  }),
  getFirstResponseTimeDistributionParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getFirstResponseTimeDistributionQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
  }),
  getInboxLabelMatrixParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getInboxLabelMatrixQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
    inbox_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    label_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
  getOutgoingMessagesCountParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOutgoingMessagesCountQuery: t.Object({
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
    group_by: t.UnionEnum(['agent', 'team', 'inbox', 'label'], { default: undefined }),
  }),
  listCampaignsParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listCampaignsResponse200: t.Array(CampaignSchema),
  createCampaignParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  getCampaignParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteCampaignParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateCampaignParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
