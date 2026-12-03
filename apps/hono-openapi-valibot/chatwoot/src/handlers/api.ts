import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestErrorSchema,
  GenericIdSchema,
  CannedResponseSchema,
  CustomAttributeSchema,
  AutomationRuleSchema,
  PortalSchema,
  PortalSingleSchema,
  PortalItemSchema,
  CategorySchema,
  ArticleSchema,
  ContactSchema,
  ConversationSchema,
  MessageSchema,
  UserSchema,
  AgentSchema,
  InboxSchema,
  BrandedEmailLayoutSchema,
  AgentBotSchema,
  ContactInboxesSchema,
  CustomFilterSchema,
  WebhookSchema,
  AccountDetailSchema,
  AccountShowResponseSchema,
  TeamSchema,
  LabelSchema,
  IntegrationsAppSchema,
  IntegrationsHookSchema,
  AuditLogSchema,
  AccountUpdatePayloadSchema,
  AgentBotCreateUpdatePayloadSchema,
  CannedResponseCreateUpdatePayloadSchema,
  CustomAttributeCreateUpdatePayloadSchema,
  AgentCreatePayloadSchema,
  AgentUpdatePayloadSchema,
  ContactCreatePayloadSchema,
  ContactUpdatePayloadSchema,
  ConversationCreatePayloadSchema,
  ConversationMessageCreatePayloadSchema,
  InboxCreatePayloadSchema,
  InboxUpdatePayloadSchema,
  AccountBrandedEmailLayoutPayloadSchema,
  TeamCreateUpdatePayloadSchema,
  LabelCreateUpdatePayloadSchema,
  CustomFilterCreateUpdatePayloadSchema,
  WebhookCreateUpdatePayloadSchema,
  IntegrationsHookCreatePayloadSchema,
  IntegrationsHookUpdatePayloadSchema,
  AutomationRuleCreateUpdatePayloadSchema,
  PortalCreateUpdatePayloadSchema,
  CategoryCreateUpdatePayloadSchema,
  ArticleCreateUpdatePayloadSchema,
  ExtendedContactSchema,
  ContactBaseSchema,
  ContactLabelsSchema,
  ConversationListSchema,
  ConversationShowSchema,
  ConversationLabelsSchema,
  AccountSummarySchema,
  AgentConversationMetricsSchema,
  ChannelSummarySchema,
  FirstResponseTimeDistributionSchema,
  InboxLabelMatrixSchema,
  OutgoingMessagesCountSchema,
  InboxSummarySchema,
  AgentSummarySchema,
  TeamSummarySchema,
  ContactsListResponseSchema,
  ContactShowResponseSchema,
  ContactConversationsResponseSchema,
  ContactableInboxesResponseSchema,
  ReportingEventSchema,
  ReportingEventsListResponseSchema,
  CampaignSchema,
  CampaignCreatePayloadSchema,
  CampaignUpdatePayloadSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/accounts/:account_id',
    describeRoute({
      tags: ['Account'],
      operationId: 'get-account-details',
      summary: 'Get account details',
      description: 'Get the details of the current account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AccountShowResponseSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Account not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id',
    describeRoute({
      tags: ['Account'],
      operationId: 'update-account',
      summary: 'Update account',
      description: 'Update account details, settings, and custom attributes',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AccountDetailSchema) } },
        },
        '401': {
          description: 'Unauthorized (requires administrator role)',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Account not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Validation error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AccountUpdatePayloadSchema),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the account'),
            v.metadata({ examples: ['My Account'] }),
          ),
          locale: v.pipe(
            v.string(),
            v.description('The locale of the account'),
            v.metadata({ examples: ['en'] }),
          ),
          domain: v.pipe(
            v.string(),
            v.description('The domain of the account'),
            v.metadata({ examples: ['example.com'] }),
          ),
          support_email: v.pipe(
            v.string(),
            v.description('The support email of the account'),
            v.metadata({ examples: ['support@example.com'] }),
          ),
          auto_resolve_after: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 10, maximum: 1439856 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(10),
                  v.maxValue(1439856),
                ),
              ),
            ),
            v.description('Auto resolve conversations after specified minutes'),
            v.metadata({ examples: [1440] }),
          ),
          auto_resolve_message: v.pipe(
            v.nullable(v.string()),
            v.description('Message to send when auto resolving'),
            v.metadata({
              examples: ['This conversation has been automatically resolved due to inactivity'],
            }),
          ),
          auto_resolve_ignore_waiting: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to ignore waiting conversations for auto resolve'),
            v.metadata({ examples: [false] }),
          ),
          industry: v.pipe(
            v.string(),
            v.description('Industry type'),
            v.metadata({ examples: ['Technology'] }),
          ),
          company_size: v.pipe(
            v.string(),
            v.description('Company size'),
            v.metadata({ examples: ['50-100'] }),
          ),
          timezone: v.pipe(
            v.string(),
            v.description('Account timezone'),
            v.metadata({ examples: ['UTC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/audit_logs',
    describeRoute({
      tags: ['Audit Logs'],
      operationId: 'get-account-audit-logs',
      summary: 'List Audit Logs in Account',
      description:
        'Get Details of Audit Log entries for an Account. This endpoint is only available in Enterprise editions and requires the audit_logs feature to be enabled.',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    per_page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of items per page'),
                      v.metadata({ examples: [25] }),
                    ),
                    total_entries: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of audit log entries'),
                      v.metadata({ examples: [150] }),
                    ),
                    current_page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Current page number'),
                      v.metadata({ examples: [1] }),
                    ),
                    audit_logs: v.pipe(
                      v.array(AuditLogSchema),
                      v.description('Array of audit log entries'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Feature not enabled or not available in current plan',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        q: v.optional(v.string()),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Inbox'] }))),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1755388800] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1755993599] }),
          ),
        ),
        sort: v.optional(v.picklist(['desc', 'asc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/agent_bots',
    describeRoute({
      tags: ['Account AgentBots'],
      operationId: 'list-all-account-agent-bots',
      summary: 'List all AgentBots',
      description: 'List all agent bots available for the current account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/agent_bots',
    describeRoute({
      tags: ['Account AgentBots'],
      operationId: 'create-an-account-agent-bot',
      summary: 'Create an Agent Bot',
      description: 'Create an agent bot in the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AgentBotCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/agent_bots/:id',
    describeRoute({
      tags: ['Account AgentBots'],
      operationId: 'get-details-of-a-single-account-agent-bot',
      summary: 'Get an agent bot details',
      description: 'Get the details of an agent bot in the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given agent bot ID does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/agent_bots/:id',
    describeRoute({
      tags: ['Account AgentBots'],
      operationId: 'delete-an-account-agent-bot',
      summary: 'Delete an AgentBot',
      description: 'Delete an AgentBot from the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The agent bot does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/agent_bots/:id',
    describeRoute({
      tags: ['Account AgentBots'],
      operationId: 'update-an-account-agent-bot',
      summary: 'Update an agent bot',
      description: "Update an agent bot's attributes",
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AgentBotCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/agents',
    describeRoute({
      tags: ['Agents'],
      operationId: 'get-account-agents',
      summary: 'List Agents in Account',
      description: 'Get Details of Agents in an Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/agents',
    describeRoute({
      tags: ['Agents'],
      operationId: 'add-new-agent-to-account',
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AgentCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/agents/:id',
    describeRoute({
      tags: ['Agents'],
      operationId: 'delete-agent-from-account',
      summary: 'Remove an Agent from Account',
      description: 'Remove an Agent from Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Agent not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/agents/:id',
    describeRoute({
      tags: ['Agents'],
      operationId: 'update-agent-in-account',
      summary: 'Update Agent in Account',
      description: 'Update an Agent in Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Agent not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AgentUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/canned_responses',
    describeRoute({
      tags: ['Canned Responses'],
      operationId: 'get-account-canned-response',
      summary: 'List all Canned Responses in an Account',
      description: 'Get Details of Canned Responses in an Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(CannedResponseSchema),
                  v.description('Array of all canned responses'),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/canned_responses',
    describeRoute({
      tags: ['Canned Responses'],
      operationId: 'add-new-canned-response-to-account',
      summary: 'Add a New Canned Response',
      description: 'Add a new Canned Response to Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CannedResponseSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CannedResponseCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/canned_responses/:id',
    describeRoute({
      tags: ['Canned Responses'],
      operationId: 'delete-canned-response-from-account',
      summary: 'Remove a Canned Response from Account',
      description: 'Remove a Canned Response from Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Canned Response not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/canned_responses/:id',
    describeRoute({
      tags: ['Canned Responses'],
      operationId: 'update-canned-response-in-account',
      summary: 'Update Canned Response in Account',
      description: 'Update a Canned Response in Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CannedResponseSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Agent not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CannedResponseCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/custom_attribute_definitions',
    describeRoute({
      tags: ['Custom Attributes'],
      operationId: 'get-account-custom-attribute',
      summary: 'List all custom attributes in an account',
      description: 'Get details of custom attributes in an Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(CustomAttributeSchema),
                  v.description('Array of all custom attributes'),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ attribute_model: v.picklist(['0', '1']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/custom_attribute_definitions',
    describeRoute({
      tags: ['Custom Attributes'],
      operationId: 'add-new-custom-attribute-to-account',
      summary: 'Add a new custom attribute',
      description: 'Add a new custom attribute to account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomAttributeSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CustomAttributeCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    describeRoute({
      tags: ['Custom Attributes'],
      operationId: 'get-details-of-a-single-custom-attribute',
      summary: 'Get a custom attribute details',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get the details of a custom attribute in the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomAttributeSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given attribute ID does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    describeRoute({
      tags: ['Custom Attributes'],
      operationId: 'delete-custom-attribute-from-account',
      summary: 'Remove a custom attribute from account',
      description: 'Remove a custom attribute from account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Custom attribute not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id',
    describeRoute({
      tags: ['Custom Attributes'],
      operationId: 'update-custom-attribute-in-account',
      summary: 'Update custom attribute in Account',
      description: 'Update a custom attribute in account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomAttributeSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Agent not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CustomAttributeCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/contacts',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactList',
      description:
        'Listing all the resolved contacts with pagination (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number',
      summary: 'List Contacts',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactsListResponseSchema) } },
        },
        '400': {
          description: 'Bad Request Error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        sort: v.optional(
          v.picklist([
            'name',
            'email',
            'phone_number',
            'last_activity_at',
            '-name',
            '-email',
            '-phone_number',
            '-last_activity_at',
          ]),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/contacts',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactCreate',
      description: 'Create a new Contact',
      summary: 'Create Contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ExtendedContactSchema) } },
        },
        '400': {
          description: 'Bad Request Error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ContactCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactDetails',
      summary: 'Show Contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get a contact belonging to the account using ID',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactShowResponseSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/accounts/:account_id/contacts/:id',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactUpdate',
      summary: 'Update Contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Update a contact belonging to the account using ID',
      responses: {
        '204': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactBaseSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', ContactUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/contacts/:id',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactDelete',
      summary: 'Delete Contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Delete a contact belonging to the account using ID',
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id/conversations',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactConversations',
      summary: 'Contact Conversations',
      description: 'Get conversations associated with that contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactConversationsResponseSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id/labels',
    describeRoute({
      tags: ['Contact Labels'],
      operationId: 'list-all-labels-of-a-contact',
      summary: 'List Labels',
      description: 'Lists all the labels of a contact',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactLabelsSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/contacts/:id/labels',
    describeRoute({
      tags: ['Contact Labels'],
      operationId: 'contact-add-labels',
      summary: 'Add Labels',
      description:
        'Add labels to a contact. Note that this API would overwrite the existing list of labels associated to the conversation.',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactLabelsSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        labels: v.pipe(
          v.array(v.string()),
          v.description('Array of labels (comma-separated strings)'),
          v.metadata({ examples: [['support', 'billing']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/search',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactSearch',
      description:
        'Search the resolved contacts using a search key, currently supports email search (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number',
      summary: 'Search Contacts',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactsListResponseSchema) } },
        },
        '401': {
          description: 'Authentication error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        q: v.optional(v.string()),
        sort: v.optional(
          v.picklist([
            'name',
            'email',
            'phone_number',
            'last_activity_at',
            '-name',
            '-email',
            '-phone_number',
            '-last_activity_at',
          ]),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/contacts/filter',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactFilter',
      description: 'Filter contacts with custom filter options and pagination',
      summary: 'Contact Filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactsListResponseSchema) } },
        },
        '400': {
          description: 'Bad Request Error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          payload: v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute_key: v.pipe(v.string(), v.description('filter attribute name')),
                  filter_operator: v.pipe(
                    v.picklist(['equal_to', 'not_equal_to', 'contains', 'does_not_contain']),
                    v.description('filter operator name'),
                  ),
                  values: v.pipe(
                    v.array(v.string()),
                    v.description('array of the attribute values to filter'),
                  ),
                  timezone: v.pipe(
                    v.string(),
                    v.description(
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    ),
                    v.metadata({ examples: ['America/Sao_Paulo'] }),
                  ),
                  query_operator: v.pipe(
                    v.picklist(['AND', 'OR']),
                    v.description('query operator name'),
                  ),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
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
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/contacts/:id/contact_inboxes',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactInboxCreation',
      description: 'Create a contact inbox record for an inbox',
      summary: 'Create contact inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactInboxesSchema) } },
        },
        '401': {
          description: 'Authentication error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Incorrect payload',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        inbox_id: v.pipe(
          v.number(),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        source_id: v.optional(v.pipe(v.string(), v.description('Contact Inbox Source Id'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/contacts/:id/contactable_inboxes',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactableInboxesGet',
      description: 'Get List of contactable Inboxes',
      summary: 'Get Contactable Inboxes',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactableInboxesResponseSchema) } },
        },
        '401': {
          description: 'Authentication error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Incorrect payload',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/data_exports',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactExportCreate',
      summary: 'Create Contact Export',
      description:
        'Create a tracked CSV export of contacts and queue it for background processing.\nRequires an administrator or a user with the `contact_manage` permission.\n\nSend export options only in the JSON request body. Query-string parameters are\nignored: they neither supply options nor override body values. An empty body\nuses the default columns and exports all resolved contacts in the account.\nUnknown body options and invalid option values return 422 without creating\nan export or queuing a job.\n',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description:
            'Export created and queued. The CSV becomes downloadable after processing completes.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.pipe(v.number(), v.integer()),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Contacts - 2026-11-09'] })),
                  data_type: v.literal('contacts'),
                  status: v.picklist(['pending', 'processing', 'completed', 'failed']),
                  export_options: v.pipe(
                    v.object({}),
                    v.description(
                      'Validated body options with default columns filled in and duplicate columns removed.',
                    ),
                  ),
                  processed_records: v.pipe(v.number(), v.integer()),
                  total_records: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
                  error_message: v.optional(v.nullable(v.string())),
                  initiated_by: v.optional(
                    v.nullable(
                      v.partial(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          email: v.string(),
                        }),
                      ),
                    ),
                  ),
                  created_at: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  updated_at: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  started_at: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  completed_at: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  artifacts_expired_at: v.optional(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  stalled: v.optional(v.boolean()),
                  downloadable: v.boolean(),
                  can_rerun: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Authentication required or insufficient permission to export contacts.',
        },
        '422': {
          description: 'Invalid export options. No export is created or queued.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  message: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Unsupported export options: unexpected.'] }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.strictObject({
        column_names: v.pipe(
          v.optional(v.array(v.string()), ['id', 'name', 'email', 'phone_number', 'labels']),
          v.description(
            'Contact column names to export. Omitted or empty uses the default columns.',
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.array(
              v.strictObject({
                attribute_key: v.string(),
                attribute_model: v.optional(v.nullable(v.string())),
                filter_operator: v.string(),
                query_operator: v.optional(v.nullable(v.string())),
                custom_attribute_type: v.optional(v.nullable(v.string())),
                values: v.pipe(
                  v.array(v.union([v.string(), v.number(), v.boolean()])),
                  v.description(
                    'Values must match the selected attribute and operator; text attributes require strings.',
                  ),
                ),
                timezone: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('IANA timezone for date filters. Omit to use UTC.'),
                  ),
                ),
              }),
            ),
            v.description(
              'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
            ),
          ),
        ),
        scope_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Display name for the selection. Does not filter contacts.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/actions/contact_merge',
    describeRoute({
      tags: ['Contacts'],
      operationId: 'contactMerge',
      summary: 'Merge Contacts',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Merge two contacts into a single contact. The base contact remains and receives all\ndata from the mergee contact. After the merge, the mergee contact is permanently deleted.\n\nThis action is irreversible. All conversations, labels, and custom attributes from the\nmergee contact will be moved to the base contact.\n',
      responses: {
        '200': {
          description: 'Contacts merged successfully',
          content: { 'application/json': { schema: resolver(ContactBaseSchema) } },
        },
        '400': {
          description: 'Bad request - invalid contact IDs or contacts cannot be merged',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'One or both contacts not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        base_contact_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the contact that will remain after the merge and receive all data'),
          v.metadata({ examples: [1] }),
        ),
        mergee_contact_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the contact that will be merged into the base contact and deleted'),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/automation_rules',
    describeRoute({
      tags: ['Automation Rule'],
      operationId: 'get-account-automation-rule',
      summary: 'List all automation rules in an account',
      description: 'Get details of automation rules in an Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AutomationRuleSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/automation_rules',
    describeRoute({
      tags: ['Automation Rule'],
      operationId: 'add-new-automation-rule-to-account',
      summary: 'Add a new automation rule',
      description: 'Add a new automation rule to account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AutomationRuleSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AutomationRuleCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/automation_rules/:id',
    describeRoute({
      tags: ['Automation Rule'],
      operationId: 'get-details-of-a-single-automation-rule',
      summary: 'Get a automation rule details',
      description: 'Get the details of a automation rule in the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(AutomationRuleSchema),
              example: {
                payload: {
                  id: 90,
                  account_id: 1,
                  name: 'add-label-bug-if-message-contains-bug',
                  description: 'add-label-bug-if-message-contains-bug',
                  event_name: 'message_created',
                  conditions: [
                    {
                      values: ['incoming'],
                      attribute_key: 'message_type',
                      query_operator: 'and',
                      filter_operator: 'equal_to',
                    },
                    { values: ['bug'], attribute_key: 'content', filter_operator: 'contains' },
                  ],
                  actions: [{ action_name: 'add_label', action_params: ['bugs', 'support-query'] }],
                  created_on: 1650555440,
                  active: true,
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given rule ID does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/automation_rules/:id',
    describeRoute({
      tags: ['Automation Rule'],
      operationId: 'delete-automation-rule-from-account',
      summary: 'Remove a automation rule from account',
      description: 'Remove a automation rule from account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'automation rule not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/automation_rules/:id',
    describeRoute({
      tags: ['Automation Rule'],
      operationId: 'update-automation-rule-in-account',
      summary: 'Update automation rule in Account',
      description: 'Update a automation rule in account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AutomationRuleSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Rule not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AutomationRuleCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/portals',
    describeRoute({
      tags: ['Help Center'],
      operationId: 'get-portal',
      summary: 'List all portals in an account',
      description: 'Get details of portals in an Account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PortalSchema),
              example: {
                payload: [
                  {
                    id: 4,
                    color: '#1F93FF',
                    custom_domain: 'chatwoot.help',
                    header_text: 'Handbook',
                    homepage_link: 'https://www.chatwoot.com',
                    name: 'Handbook',
                    page_title: 'Handbook',
                    slug: 'handbook',
                    archived: false,
                    account_id: 1,
                    config: {
                      allowed_locales: [{ code: 'en', articles_count: 32, categories_count: 9 }],
                    },
                    inbox: {
                      id: 37,
                      avatar_url: 'https://example.com/avatar.png',
                      channel_id: 1,
                      name: 'Chatwoot',
                      channel_type: 'Channel::WebWidget',
                      greeting_enabled: true,
                      widget_color: '#1F93FF',
                      website_url: 'chatwoot.com',
                    },
                    logo: {
                      id: 19399916,
                      portal_id: 4,
                      file_type: 'image/png',
                      account_id: 1,
                      file_url: 'https://example.com/logo.png',
                      blob_id: 21239614,
                      filename: 'square.png',
                    },
                    meta: { all_articles_count: 0, categories_count: 9, default_locale: 'en' },
                  },
                ],
              },
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/portals',
    describeRoute({
      tags: ['Help Center'],
      operationId: 'add-new-portal-to-account',
      summary: 'Add a new portal',
      description: 'Add a new portal to account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortalSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', PortalCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/portals/:portal_slug',
    describeRoute({
      tags: ['Help Center'],
      operationId: 'get-details-of-a-single-portal',
      summary: 'Get a portal details',
      description: 'Get the details of a portal in the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PortalItemSchema),
              example: {
                id: 123,
                archived: false,
                color: '#1F93FF',
                config: {
                  allowed_locales: [{ code: 'en', articles_count: 32, categories_count: 9 }],
                },
                custom_domain: 'chatwoot.help',
                header_text: 'Handbook',
                homepage_link: 'https://www.chatwoot.com',
                name: 'Handbook',
                slug: 'handbook',
                page_title: 'Handbook',
                account_id: 123,
                inbox: {
                  id: 123,
                  name: 'Chatwoot',
                  website_url: 'chatwoot.com',
                  channel_type: 'Channel::WebWidget',
                  avatar_url: 'https://example.com/avatar.png',
                  widget_color: '#1F93FF',
                  website_token: '4cWzuf9i9jxN9tbnv8K9STKU',
                  enable_auto_assignment: true,
                  web_widget_script: '<script>...</script>',
                  welcome_title: 'Hi there ! 🙌🏼',
                  welcome_tagline: 'We make it simple to connect with us.',
                  greeting_enabled: true,
                  greeting_message: 'Hey there 👋, Thank you for reaching out to us.',
                  channel_id: 123,
                  working_hours_enabled: true,
                  enable_email_collect: true,
                  csat_survey_enabled: true,
                  timezone: 'America/Los_Angeles',
                  business_name: 'Chatwoot',
                  hmac_mandatory: true,
                },
                logo: {
                  id: 123,
                  portal_id: 123,
                  file_type: 'image/png',
                  account_id: 123,
                  file_url: 'https://example.com/logo.png',
                  blob_id: 123,
                  filename: 'square.png',
                },
                meta: { all_articles_count: 32, categories_count: 9, default_locale: 'en' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given portal slug does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        portal_slug: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/portals/:portal_slug',
    describeRoute({
      tags: ['Help Center'],
      operationId: 'update-portal-to-account',
      summary: 'Update a portal',
      description: 'Update a portal to account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PortalSingleSchema),
              example: {
                payload: {
                  id: 123,
                  archived: false,
                  color: '#1F93FF',
                  config: {
                    allowed_locales: [{ code: 'en', articles_count: 32, categories_count: 9 }],
                  },
                  custom_domain: 'chatwoot.help',
                  header_text: 'Handbook',
                  homepage_link: 'https://www.chatwoot.com',
                  name: 'Handbook',
                  slug: 'handbook',
                  page_title: 'Handbook',
                  account_id: 123,
                  inbox: {
                    id: 123,
                    name: 'Chatwoot',
                    website_url: 'chatwoot.com',
                    channel_type: 'Channel::WebWidget',
                    avatar_url: 'https://example.com/avatar.png',
                    widget_color: '#1F93FF',
                    website_token: '4cWzuf9i9jxN9tbnv8K9STKU',
                    enable_auto_assignment: true,
                    web_widget_script: '<script>...</script>',
                    welcome_title: 'Hi there ! 🙌🏼',
                    welcome_tagline: 'We make it simple to connect with us.',
                    greeting_enabled: true,
                    greeting_message: 'Hey there 👋, Thank you for reaching out to us.',
                    channel_id: 123,
                    working_hours_enabled: true,
                    enable_email_collect: true,
                    csat_survey_enabled: true,
                    timezone: 'America/Los_Angeles',
                    business_name: 'Chatwoot',
                    hmac_mandatory: true,
                  },
                  logo: {
                    id: 123,
                    portal_id: 123,
                    file_type: 'image/png',
                    account_id: 123,
                    file_url: 'https://example.com/logo.png',
                    blob_id: 123,
                    filename: 'square.png',
                  },
                  meta: { all_articles_count: 32, categories_count: 9, default_locale: 'en' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Portal not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        portal_slug: v.string(),
      }),
    ),
    validator('json', PortalCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/portals/:portal_slug/categories',
    describeRoute({
      tags: ['Help Center'],
      operationId: 'add-new-category-to-account',
      summary: 'Add a new category',
      description: 'Add a new category to portal',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CategorySchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        portal_slug: v.string(),
      }),
    ),
    validator('json', CategoryCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/portals/:portal_slug/articles',
    describeRoute({
      tags: ['Help Center'],
      operationId: 'add-new-article-to-account',
      summary: 'Add a new article',
      description: 'Add a new article to portal',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ArticleSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        portal_slug: v.string(),
      }),
    ),
    validator('json', ArticleCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/meta',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'conversationListMeta',
      description: 'Get open, unassigned and all Conversation counts',
      summary: 'Get Conversation Counts',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    meta: v.partial(
                      v.object({
                        mine_count: v.number(),
                        unassigned_count: v.number(),
                        assigned_count: v.number(),
                        all_count: v.number(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request Error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        status: v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
        q: v.optional(v.string()),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'conversationList',
      description: 'List all the conversations with pagination',
      summary: 'Conversations List',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationListSchema) } },
        },
        '400': {
          description: 'Bad Request Error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        assignee_type: v.optional(v.picklist(['me', 'unassigned', 'all', 'assigned']), 'all'),
        status: v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
        sort_by: v.optional(
          v.picklist([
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
          ]),
          'last_activity_at_desc',
        ),
        q: v.optional(v.string()),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'newConversation',
      summary: 'Create New Conversation',
      description:
        'Creating a conversation in chatwoot requires a source id. \n\n Learn more about source_id: https://www.chatwoot.com/hc/user-guide/articles/1677839703-how-to-create-an-api-channel-inbox#send-messages-to-the-api-channel',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.description('ID of the conversation')),
                    account_id: v.pipe(v.number(), v.description('Account Id')),
                    inbox_id: v.pipe(v.number(), v.description('ID of the inbox')),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ConversationCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/filter',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'conversationFilter',
      description: 'Filter conversations with custom filter options and pagination',
      summary: 'Conversations Filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationListSchema) } },
        },
        '400': {
          description: 'Bad Request Error',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort_by: v.optional(
          v.picklist([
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
          ]),
          'last_activity_at_desc',
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          payload: v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute_key: v.pipe(v.string(), v.description('filter attribute name')),
                  filter_operator: v.pipe(
                    v.picklist(['equal_to', 'not_equal_to', 'contains', 'does_not_contain']),
                    v.description('filter operator name'),
                  ),
                  values: v.pipe(
                    v.array(v.string()),
                    v.description('array of the attribute values to filter'),
                  ),
                  timezone: v.pipe(
                    v.string(),
                    v.description(
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    ),
                    v.metadata({ examples: ['America/Sao_Paulo'] }),
                  ),
                  query_operator: v.pipe(
                    v.picklist(['AND', 'OR']),
                    v.description('query operator name'),
                  ),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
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
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'get-details-of-a-conversation',
      summary: 'Conversation Details',
      security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get all details regarding a conversation with all messages in the conversation',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationShowSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/conversations/:conversation_id',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'update-conversation',
      summary: 'Update Conversation',
      description: 'Update Conversation Attributes',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Validation error',
          content: { 'application/json': { schema: resolver(v.object({ error: v.string() })) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          priority: v.pipe(
            v.nullable(v.picklist(['urgent', 'high', 'medium', 'low'])),
            v.description('The priority of the conversation. Set to null to clear the priority.'),
            v.metadata({ examples: ['high'] }),
          ),
          sla_policy_id: v.pipe(
            v.number(),
            v.description('The ID of the SLA policy (Available only in Enterprise edition)'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_status',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'toggle-status-of-a-conversation',
      summary: 'Toggle Status',
      description:
        'Toggle the status of a conversation. Pass `status` to explicitly set the\nconversation state. Use `snoozed` along with `snoozed_until` to snooze a\nconversation until a specific time. If `snoozed_until` is omitted, the\nconversation is snoozed until the next reply from the contact. Regardless\nof the value provided, snoozed conversations always reopen on the next\nreply from the contact.',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    meta: v.object({}),
                    payload: v.partial(
                      v.object({
                        success: v.boolean(),
                        current_status: v.picklist(['open', 'resolved', 'pending', 'snoozed']),
                        conversation_id: v.number(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        status: v.pipe(
          v.picklist(['open', 'resolved', 'pending', 'snoozed']),
          v.description('The status of the conversation'),
          v.metadata({ examples: ['open'] }),
        ),
        snoozed_until: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
            ),
            v.metadata({ examples: [1757506877] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_priority',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'toggle-priority-of-a-conversation',
      summary: 'Toggle Priority',
      description: 'Toggles the priority of conversation',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Validation error',
          content: { 'application/json': { schema: resolver(v.object({ error: v.string() })) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          priority: v.pipe(
            v.nullable(v.picklist(['urgent', 'high', 'medium', 'low'])),
            v.description(
              'The priority of the conversation. Omit or set to null to clear the priority.',
            ),
            v.metadata({ examples: ['high'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_typing_status',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'toggle-typing-status-of-a-conversation',
      summary: 'Toggle Typing Status',
      description: 'Toggles the typing status for a conversation.',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        typing_status: v.pipe(
          v.picklist(['on', 'off']),
          v.description('Typing status to set.'),
          v.metadata({ examples: ['on'] }),
        ),
        is_private: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the typing event is for private notes.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/update_last_seen',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'conversationUpdateLastSeen',
      summary: 'Update Last Seen',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Updates the last seen of the conversation so that conversations will have the bubbles in the agents screen',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationShowSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Contact not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/custom_attributes',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'update-custom-attributes-of-a-conversation',
      summary: 'Update Custom Attributes',
      description: 'Updates the custom attributes of a conversation',
      security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    custom_attributes: v.pipe(
                      v.object({}),
                      v.description('The custom attributes of the conversation'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        custom_attributes: v.pipe(
          v.object({}),
          v.description('The custom attributes to be set for the conversation'),
          v.metadata({ examples: [{ order_id: '12345', previous_conversation: '67890' }] }),
        ),
        merge: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/destroy_custom_attributes',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'destroy-custom-attributes-of-a-conversation',
      summary: 'Destroy Custom Attributes',
      description: 'Removes the given custom attribute keys from a conversation',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    custom_attributes: v.pipe(
                      v.object({}),
                      v.description('The remaining custom attributes of the conversation'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        custom_attributes: v.pipe(
          v.array(v.string()),
          v.description('The list of custom attribute keys to remove from the conversation'),
          v.metadata({ examples: [['order_id', 'previous_conversation']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/assignments',
    describeRoute({
      tags: ['Conversation Assignments'],
      operationId: 'assign-a-conversation',
      summary: 'Assign Conversation',
      description: 'Assign a conversation to an agent or a team',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          assignee_id: v.pipe(
            v.number(),
            v.description('Id of the assignee user'),
            v.metadata({ examples: [1] }),
          ),
          team_id: v.pipe(
            v.number(),
            v.description(
              'Id of the team. If the assignee_id is present, this param would be ignored',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/labels',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'list-all-labels-of-a-conversation',
      summary: 'List Labels',
      security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
      description: 'Lists all the labels of a conversation',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationLabelsSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/labels',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'conversation-add-labels',
      summary: 'Add Labels',
      security: [{ userBearerAuth: [] }, { agentBotBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Add labels to a conversation. Note that this API would overwrite the existing list of labels associated to the conversation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConversationLabelsSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        labels: v.pipe(
          v.array(v.string()),
          v.description('Array of labels (comma-separated strings)'),
          v.metadata({ examples: [['support', 'billing']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/reporting_events',
    describeRoute({
      tags: ['Conversations'],
      operationId: 'get-conversation-reporting-events',
      summary: 'Conversation Reporting Events',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get reporting events for a specific conversation. This endpoint returns events such as first response time, resolution time, and other metrics for the conversation, sorted by creation time in ascending order.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(ReportingEventSchema),
                  v.description('Array of reporting events for the conversation'),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/branded_email_layout',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'getAccountBrandedEmailLayout',
      summary: 'Get account branded email layout',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get the account-scoped Liquid HTML layout used as the fallback for branded email replies.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BrandedEmailLayoutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/branded_email_layout',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'updateAccountBrandedEmailLayout',
      summary: 'Update account branded email layout',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Update or clear the account-scoped Liquid HTML layout used as the fallback for branded email replies.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BrandedEmailLayoutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'Validation failed',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AccountBrandedEmailLayoutPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'listAllInboxes',
      summary: 'List all inboxes',
      description: 'List all inboxes available in the current account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(v.array(InboxSchema), v.description('Array of inboxes')),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/inboxes',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'inboxCreation',
      summary: 'Create an inbox',
      description: 'You can create more than one website inbox in each account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InboxSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', InboxCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes/:id',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'GetInbox',
      summary: 'Get an inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get an inbox available in the current account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InboxSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/inboxes/:id',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'updateInbox',
      summary: 'Update Inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Update an existing inbox',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InboxSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', InboxUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes/:id/message_templates',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'listWhatsappMessageTemplates',
      summary: 'List WhatsApp message templates',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'List the cached message templates available for a native or Twilio WhatsApp inbox',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Native or Twilio WhatsApp message templates available for the inbox',
                      ),
                    ),
                    meta: v.partial(
                      v.object({
                        last_sync_attempt_at: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description('Time when template synchronization was last attempted'),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'The inbox is not a WhatsApp inbox',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/inboxes/:id/agent_bot',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'getInboxAgentBot',
      summary: 'Show Inbox Agent Bot',
      description: 'See if an agent bot is associated to the Inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '204': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentBotSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found, Agent bot not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/inboxes/:id/set_agent_bot',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'updateAgentBot',
      summary: 'Add or remove agent bot',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'To add an agent bot pass agent_bot id, to remove agent bot from an inbox pass null',
      responses: {
        '204': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found, Agent bot not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        agent_bot: v.pipe(v.number(), v.description('Agent bot ID'), v.metadata({ examples: [1] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/inbox_members/:inbox_id',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'get-inbox-members',
      summary: 'List Agents in Inbox',
      description: 'Get Details of Agents in an Inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.array(AgentSchema),
                      v.description('Array of all active agents'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        inbox_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/inbox_members',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'add-new-agent-to-inbox',
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.array(AgentSchema),
                      v.description('Array of all active agents'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'User must exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        inbox_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the inbox'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/inbox_members',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'delete-agent-in-inbox',
      summary: 'Remove an Agent from Inbox',
      description: 'Remove an Agent from Inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'User must exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        inbox_id: v.pipe(v.string(), v.description('The ID of the inbox')),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be deleted from the inbox'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/inbox_members',
    describeRoute({
      tags: ['Inboxes'],
      operationId: 'update-agents-in-inbox',
      summary: 'Update Agents in Inbox',
      description: 'All agents except the one passed in params will be removed',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.array(AgentSchema),
                      v.description('Array of all active agents'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Inbox not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'User must exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        inbox_id: v.pipe(
          v.string(),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the inbox'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/labels',
    describeRoute({
      tags: ['Labels'],
      operationId: 'list-all-labels',
      summary: 'List all labels',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'List all labels available in the current account',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(v.array(LabelSchema), v.description('Array of labels')),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/labels',
    describeRoute({
      tags: ['Labels'],
      operationId: 'create-a-label',
      summary: 'Create a label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Create a label in the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(LabelSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', LabelCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/labels/:id',
    describeRoute({
      tags: ['Labels'],
      operationId: 'get-details-of-a-single-label',
      summary: 'Get a label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get the details of a label in the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(LabelSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given label ID does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/labels/:id',
    describeRoute({
      tags: ['Labels'],
      operationId: 'delete-a-label',
      summary: 'Delete a label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Delete a label from the account',
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The label does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/labels/:id',
    describeRoute({
      tags: ['Labels'],
      operationId: 'update-a-label',
      summary: 'Update a label',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: "Update a label's attributes",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(LabelSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', LabelCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages',
    describeRoute({
      tags: ['Messages'],
      operationId: 'list-all-messages',
      summary: 'Get messages',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'List all messages of a conversation',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    meta: v.partial(
                      v.object({
                        labels: v.array(v.string()),
                        additional_attributes: v.object({}),
                        contact: ContactSchema,
                        assignee: AgentSchema,
                        agent_last_seen_at: v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        assignee_last_seen_at: v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      }),
                    ),
                    payload: v.pipe(v.array(MessageSchema), v.description('Array of messages')),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages',
    describeRoute({
      tags: ['Messages'],
      operationId: 'create-a-new-message-in-a-conversation',
      summary: 'Create New Message',
      description:
        'Create a new message in the conversation.\n\nUse `application/json` for text messages and `multipart/form-data` when the\nmessage includes file attachments.\n\n### Multipart attachment request\n\nSend files with the `attachments[]` form field. `curl -F` sets the\n`multipart/form-data` content type and boundary automatically.\n\n```bash\ncurl -X POST "https://app.chatwoot.com/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages" \\\n  -H "Authorization: Bearer <your-api-token>" \\\n  -F "content=Here is the screenshot" \\\n  -F "message_type=outgoing" \\\n  -F "private=false" \\\n  -F "attachments[]=@/path/to/screenshot.png"\n```\n\n### Replying to a message\n\nSet `content_attributes.in_reply_to` to a Chatwoot message ID in this conversation,\nor `content_attributes.in_reply_to_external_id` to its `source_id`.\nChatwoot resolves the other reference and displays the quoted message.\n\n```json\n{\n  "content": "Yes, that one is in stock",\n  "content_attributes": {\n    "in_reply_to_external_id": "external-message-123"\n  }\n}\n```\n\n## WhatsApp Template Messages\n\nFor WhatsApp channels, you can send structured template messages using the `template_params` field. \nTemplates must be pre-approved in WhatsApp Business Manager.\n\nBy default, `content` is treated as the already-rendered transcript text for\ncompatibility with existing API and mobile clients. To submit the original\ntemplate body instead, set `template_params.content_mode` to `raw_template`;\nChatwoot will substitute `processed_params.body` before saving the transcript.\n\n### Example Templates\n\n**Text with Image Header:**\n```json\n{\n  "content": "Hi your order 121212 is confirmed. Please wait for further updates",\n  "template_params": {\n    "name": "order_confirmation",\n    "category": "MARKETING",\n    "language": "en",\n    "processed_params": {\n      "body": {\n        "1": "121212"\n      },\n      "header": {\n        "media_url": "https://picsum.photos/200/300",\n        "media_type": "image"\n      }\n    }\n  }\n}\n```\n\n**Text with Copy Code Button:**\n```json\n{\n  "content": "Special offer! Get 30% off your next purchase. Use the code below",\n  "template_params": {\n    "name": "discount_coupon",\n    "category": "MARKETING",\n    "language": "en",\n    "processed_params": {\n      "body": {\n        "discount_percentage": "30"\n      },\n      "buttons": [{\n        "type": "copy_code",\n        "parameter": "SAVE20"\n      }]\n    }\n  }\n}\n```\n',
      security: [
        { userBearerAuth: [] },
        { agentBotBearerAuth: [] },
        { userApiKey: [] },
        { agentBotApiKey: [] },
      ],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.intersect([GenericIdSchema, MessageSchema])) },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ConversationMessageCreatePayloadSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            content: v.pipe(
              v.string(),
              v.description('The content of the message'),
              v.metadata({ examples: ['Here is the screenshot'] }),
            ),
            message_type: v.pipe(
              v.picklist(['outgoing', 'incoming']),
              v.description('The type of the message'),
              v.metadata({ examples: ['outgoing'] }),
            ),
            private: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Flag to identify if it is a private note'),
              v.metadata({ examples: [false] }),
            ),
            content_type: v.pipe(
              v.picklist(['text', 'input_email', 'cards', 'input_select', 'form', 'article']),
              v.description('Content type of the message'),
              v.metadata({ examples: ['text'] }),
            ),
            content_attributes: v.pipe(
              v.object({}),
              v.description('Attributes based on the content type'),
              v.metadata({ examples: [{}] }),
            ),
            'attachments[]': v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.file()),
              ),
              v.description('Files to attach to the message'),
            ),
          }),
        ),
        v.description('Form data payload for creating a message with file attachments.'),
        v.metadata({
          examples: [
            {
              content: 'Here is the screenshot',
              message_type: 'outgoing',
              private: false,
              'attachments[]': ['screenshot.png'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id',
    describeRoute({
      tags: ['Messages'],
      operationId: 'delete-a-message',
      summary: 'Delete a message',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: "Delete a message and it's attachments from the conversation.",
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The message or conversation does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id',
    describeRoute({
      tags: ['Messages'],
      operationId: 'update-message-status',
      summary: 'Update message status',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        "Updates the delivery status of a single message. Available only for messages in\nAPI channel inboxes, where your own system is responsible for delivering messages\nand reporting what happened. Use this to push `sent`, `delivered`, and `read`\nreceipts into Chatwoot, for example, to mark an agent's message as read when the\nend user views it in your client, so the agent sees the read indicator on the\nmessage.\n\nA message already marked `read` cannot be moved back to `delivered`. When\nreporting a failure, include `external_error` with the reason, which is shown to\nthe agent along with the failed indicator.\n",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.intersect([GenericIdSchema, MessageSchema])) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '403': {
          description: 'The message does not belong to an API channel inbox',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The message or conversation does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        status: v.pipe(
          v.picklist(['sent', 'delivered', 'read', 'failed']),
          v.description('The new status of the message'),
        ),
        external_error: v.optional(
          v.pipe(v.string(), v.description('Error description, stored only when status is failed')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/integrations/apps',
    describeRoute({
      tags: ['Integrations'],
      operationId: 'get-details-of-all-integrations',
      summary: 'List all the Integrations',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get the details of all Integrations available for the account',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    payload: v.pipe(
                      v.array(IntegrationsAppSchema),
                      v.description('Array of Integration apps'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Url not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/integrations/hooks',
    describeRoute({
      tags: ['Integrations'],
      operationId: 'create-an-integration-hook',
      summary: 'Create an integration hook',
      description: 'Create an integration hook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IntegrationsHookSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', IntegrationsHookCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/integrations/hooks/:hook_id',
    describeRoute({
      tags: ['Integrations'],
      operationId: 'delete-an-integration-hook',
      summary: 'Delete an Integration Hook',
      description: 'Delete an Integration Hook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The hook does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/integrations/hooks/:hook_id',
    describeRoute({
      tags: ['Integrations'],
      operationId: 'update-an-integrations-hook',
      summary: 'Update an Integration Hook',
      description: 'Update an Integration Hook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(IntegrationsHookSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', IntegrationsHookUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/profile',
    describeRoute({
      tags: ['Profile'],
      operationId: 'fetchProfile',
      summary: 'Fetch user profile',
      description: 'Get the user profile details',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/profile',
    describeRoute({
      tags: ['Profile'],
      operationId: 'updateProfile',
      summary: 'Update user profile',
      description: 'Update the user profile details',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'json',
      v.object({
        profile: v.partial(
          v.object({
            name: v.string(),
            email: v.string(),
            display_name: v.string(),
            message_signature: v.string(),
            phone_number: v.string(),
            current_password: v.string(),
            password: v.string(),
            password_confirmation: v.string(),
            ui_settings: v.object({}),
          }),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        profile: v.partial(
          v.object({
            name: v.string(),
            email: v.string(),
            display_name: v.string(),
            message_signature: v.string(),
            phone_number: v.string(),
            current_password: v.string(),
            password: v.string(),
            password_confirmation: v.string(),
            avatar: v.file(),
            ui_settings: v.object({}),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/teams',
    describeRoute({
      tags: ['Teams'],
      operationId: 'list-all-teams',
      summary: 'List all teams',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'List all teams available in the current account',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.array(TeamSchema), v.description('Array of teams'))),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/teams',
    describeRoute({
      tags: ['Teams'],
      operationId: 'create-a-team',
      summary: 'Create a team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Create a team in the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TeamSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', TeamCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/teams/:team_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'get-details-of-a-single-team',
      summary: 'Get a team details',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get the details of a team in the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TeamSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given team ID does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/teams/:team_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'delete-a-team',
      summary: 'Delete a team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Delete a team from the account',
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The team does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/teams/:team_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'update-a-team',
      summary: 'Update a team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: "Update a team's attributes",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TeamSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', TeamCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    describeRoute({
      tags: ['Teams'],
      operationId: 'get-team-members',
      summary: 'List Agents in Team',
      description: 'Get Details of Agents in an Team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team')),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Team not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    describeRoute({
      tags: ['Teams'],
      operationId: 'add-new-agent-to-team',
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Team not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'User must exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the team'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    describeRoute({
      tags: ['Teams'],
      operationId: 'delete-agent-in-team',
      summary: 'Remove an Agent from Team',
      description: 'Remove an Agent from Team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': { description: 'Success' },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Team not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'User must exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be deleted from the team'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/teams/:team_id/team_members',
    describeRoute({
      tags: ['Teams'],
      operationId: 'update-agents-in-team',
      summary: 'Update Agents in Team',
      description: 'All agents except the one passed in params will be removed',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team')),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Team not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '422': {
          description: 'User must exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the team'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/custom_filters',
    describeRoute({
      tags: ['Custom Filters'],
      operationId: 'list-all-filters',
      summary: 'List all custom filters',
      description: 'List all custom filters in a category of a user',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(CustomFilterSchema), v.description('Array of custom filters')),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ filter_type: v.picklist(['conversation', 'contact', 'report']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/custom_filters',
    describeRoute({
      tags: ['Custom Filters'],
      operationId: 'create-a-custom-filter',
      summary: 'Create a custom filter',
      description: 'Create a custom filter in the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomFilterSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ filter_type: v.picklist(['conversation', 'contact', 'report']) })),
    ),
    validator('json', CustomFilterCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    describeRoute({
      tags: ['Custom Filters'],
      operationId: 'get-details-of-a-single-custom-filter',
      summary: 'Get a custom filter details',
      description: 'Get the details of a custom filter in the account',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomFilterSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given team ID does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    describeRoute({
      tags: ['Custom Filters'],
      operationId: 'delete-a-custom-filter',
      summary: 'Delete a custom filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Delete a custom filter from the account',
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The custom filter does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id',
    describeRoute({
      tags: ['Custom Filters'],
      operationId: 'update-a-custom-filter',
      summary: 'Update a custom filter',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: "Update a custom filter's attributes",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomFilterSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CustomFilterCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'list-all-webhooks',
      summary: 'List all webhooks',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'List all webhooks in the account',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(WebhookSchema), v.description('Array of webhook objects')),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'create-a-webhook',
      summary: 'Add a webhook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Add a webhook subscription to the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WebhookCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'delete-a-webhook',
      summary: 'Delete a webhook',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Delete a webhook from the account',
      responses: {
        '200': { description: 'Success' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '404': {
          description: 'The webhook does not exist in the account',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/webhooks/:webhook_id',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'update-a-webhook',
      summary: 'Update a webhook object',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Update a webhook object in the account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WebhookCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/reporting_events',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-account-reporting-events',
      summary: 'Account Reporting Events',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get paginated reporting events for the account. This endpoint returns reporting events such as first response time, resolution time, and other metrics. Only administrators can access this endpoint. Results are paginated with 25 items per page.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ReportingEventsListResponseSchema) } },
        },
        '403': {
          description: 'Access denied - Only administrators can access this endpoint',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports',
    describeRoute({
      tags: ['Reports'],
      operationId: 'list-all-conversation-statistics',
      summary: 'Get Account reports',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get Account reports for a specific type, metric and date range',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.partial(v.object({ value: v.string(), timestamp: v.number() }))),
                  v.description('Array of date based conversation statistics'),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'reports not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        metric: v.picklist([
          'conversations_count',
          'incoming_messages_count',
          'outgoing_messages_count',
          'avg_first_response_time',
          'avg_resolution_time',
          'resolutions_count',
        ]),
        type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
        id: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports/summary',
    describeRoute({
      tags: ['Reports'],
      operationId: 'list-all-conversation-statistics-summary',
      summary: 'Get Account reports summary',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get Account reports summary for a specific type and date range',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AccountSummarySchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'reports not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
        id: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports/conversations',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-account-conversation-metrics',
      summary: 'Account Conversation Metrics',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get conversation metrics for Account',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({ open: v.number(), unattended: v.number(), unassigned: v.number() }),
                  ),
                  v.description('Object of account conversation metrics'),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'reports not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ type: v.literal('account') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports/conversations/',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-agent-conversation-metrics',
      summary: 'Agent Conversation Metrics',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description: 'Get conversation metrics for Agent',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(AgentConversationMetricsSchema),
                  v.description('Array of agent based conversation metrics'),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'reports not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ type: v.literal('agent'), user_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/channel',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-channel-summary-report',
      summary: 'Get conversation statistics grouped by channel type',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get conversation counts grouped by channel type and status for a given date range.\nReturns statistics for each channel type including open, resolved, pending, snoozed, and total conversation counts.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.10.0 and above. The date range is limited to a maximum of 6 months.\n',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ChannelSummarySchema) } },
        },
        '400': {
          description: 'Date range exceeds 6 months limit',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ since: v.string(), until: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/inbox',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-inbox-summary-report',
      summary: 'Get conversation statistics grouped by inbox',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get conversation statistics grouped by inbox for a given date range.\nReturns metrics for each inbox including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InboxSummarySchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.string(),
          until: v.string(),
          business_hours: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/agent',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-agent-summary-report',
      summary: 'Get conversation statistics grouped by agent',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get conversation statistics grouped by agent for a given date range.\nReturns metrics for each agent including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AgentSummarySchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.string(),
          until: v.string(),
          business_hours: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/summary_reports/team',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-team-summary-report',
      summary: 'Get conversation statistics grouped by team',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get conversation statistics grouped by team for a given date range.\nReturns metrics for each team including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TeamSummarySchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.string(),
          until: v.string(),
          business_hours: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports/first_response_time_distribution',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-first-response-time-distribution',
      summary: 'Get first response time distribution by channel',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get the distribution of first response times grouped by channel type.\nReturns conversation counts in different time buckets (0-1h, 1-4h, 4-8h, 8-24h, 24h+) for each channel type.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(FirstResponseTimeDistributionSchema) },
          },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ since: v.string(), until: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports/inbox_label_matrix',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-inbox-label-matrix',
      summary: 'Get inbox-label matrix report',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get a matrix showing the count of conversations for each inbox-label combination.\nReturns a list of inboxes, labels, and a 2D matrix where each cell contains the count of conversations\nin a specific inbox that have a specific label applied.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InboxLabelMatrixSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.string(),
          until: v.string(),
          inbox_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          label_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:account_id/reports/outgoing_messages_count',
    describeRoute({
      tags: ['Reports'],
      operationId: 'get-outgoing-messages-count',
      summary: 'Get outgoing messages count grouped by entity',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Get the count of outgoing messages grouped by a specified entity (agent, team, inbox, or label).\nWhen grouped by agent, messages sent by bots (AgentBot, Captain::Assistant) are excluded.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(OutgoingMessagesCountSchema) } },
        },
        '403': {
          description: 'Access denied',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        group_by: v.picklist(['agent', 'team', 'inbox', 'label']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/campaigns',
    describeRoute({
      tags: ['Campaigns'],
      operationId: 'list-campaigns',
      summary: 'List campaigns',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'List all campaigns in the account. The response is an unpaginated array. Requires an account administrator and API access enabled for the account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(CampaignSchema)) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:account_id/campaigns',
    describeRoute({
      tags: ['Campaigns'],
      operationId: 'create-campaign',
      summary: 'Create a campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Create a campaign. For a supported messaging inbox, provide scheduled_at to schedule a one-off campaign; omitting it makes the campaign eligible for the next scheduler run. Website campaigns use trigger_rules instead. Channel-specific campaign availability and requirements still apply. One-off campaigns require at least one audience label for delivery. WhatsApp campaigns also require template_params with the selected template name, language, and any variable values. A successful creation response does not confirm delivery. Requires an account administrator and API access enabled for the account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
        '422': { description: 'Campaign validation failed' },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CampaignCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:account_id/campaigns/:id',
    describeRoute({
      tags: ['Campaigns'],
      operationId: 'get-campaign',
      summary: 'Get a campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Retrieve a campaign using its account-scoped ID. Requires an account administrator and API access enabled for the account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/accounts/:account_id/campaigns/:id',
    describeRoute({
      tags: ['Campaigns'],
      operationId: 'delete-campaign',
      summary: 'Delete a campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Delete a campaign from the account. Requires an account administrator and API access enabled for the account.',
      responses: {
        '200': { description: 'Success' },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/:account_id/campaigns/:id',
    describeRoute({
      tags: ['Campaigns'],
      operationId: 'update-campaign',
      summary: 'Update a campaign',
      security: [{ userBearerAuth: [] }, { userApiKey: [] }],
      description:
        'Update campaign fields, including scheduled_at to reschedule an active one-off campaign. Completed campaigns cannot be updated. Requires an account administrator and API access enabled for the account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
        '422': { description: 'Campaign validation failed' },
      },
    }),
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CampaignUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
