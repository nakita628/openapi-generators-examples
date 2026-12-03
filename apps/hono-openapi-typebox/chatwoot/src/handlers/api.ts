import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountShowResponseSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Account not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountDetailSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized (requires administrator role)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Account not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUpdatePayloadSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Name of the account', examples: ['My Account'] }),
          ),
          locale: Type.Optional(
            Type.String({ description: 'The locale of the account', examples: ['en'] }),
          ),
          domain: Type.Optional(
            Type.String({ description: 'The domain of the account', examples: ['example.com'] }),
          ),
          support_email: Type.Optional(
            Type.String({
              description: 'The support email of the account',
              examples: ['support@example.com'],
            }),
          ),
          auto_resolve_after: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 10,
                    () => 'must be >= 10',
                  ),
                  (value) => Number(value) <= 1439856,
                  () => 'must be <= 1439856',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          auto_resolve_message: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Message to send when auto resolving',
                examples: ['This conversation has been automatically resolved due to inactivity'],
              }),
              Type.Null(),
            ]),
          ),
          auto_resolve_ignore_waiting: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          industry: Type.Optional(
            Type.String({ description: 'Industry type', examples: ['Technology'] }),
          ),
          company_size: Type.Optional(
            Type.String({ description: 'Company size', examples: ['50-100'] }),
          ),
          timezone: Type.Optional(
            Type.String({ description: 'Account timezone', examples: ['UTC'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    per_page: Type.Optional(
                      Type.Integer({ description: 'Number of items per page', examples: [25] }),
                    ),
                    total_entries: Type.Optional(
                      Type.Integer({
                        description: 'Total number of audit log entries',
                        examples: [150],
                      }),
                    ),
                    current_page: Type.Optional(
                      Type.Integer({ description: 'Current page number', examples: [1] }),
                    ),
                    audit_logs: Type.Optional(
                      Type.Array(AuditLogSchema, { description: 'Array of audit log entries' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Feature not enabled or not available in current plan',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          q: Type.Optional(Type.String()),
          types: Type.Optional(Type.Array(Type.String({ examples: ['Inbox'] }))),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(AgentBotSchema, { description: 'Array of agent bots' }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentBotSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AgentBotCreateUpdatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentBotSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given agent bot ID does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The agent bot does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentBotSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AgentBotCreateUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Array(AgentSchema, { description: 'Array of all active agents' }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AgentCreatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Agent not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Agent not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AgentUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Array(CannedResponseSchema, {
                    description: 'Array of all canned responses',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CannedResponseSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CannedResponseCreateUpdatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Canned Response not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CannedResponseSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Agent not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CannedResponseCreateUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Array(CustomAttributeSchema, {
                    description: 'Array of all custom attributes',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ attribute_model: Type.Union([Type.Literal('0'), Type.Literal('1')]) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomAttributeSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomAttributeCreateUpdatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomAttributeSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given attribute ID does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Custom attribute not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomAttributeSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Agent not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomAttributeCreateUpdatePayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactsListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('email'),
              Type.Literal('phone_number'),
              Type.Literal('last_activity_at'),
              Type.Literal('-name'),
              Type.Literal('-email'),
              Type.Literal('-phone_number'),
              Type.Literal('-last_activity_at'),
            ]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExtendedContactSchema)) },
          },
        },
        '400': {
          description: 'Bad Request Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactCreatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactShowResponseSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactBaseSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactUpdatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactConversationsResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactLabelsSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactLabelsSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          labels: Type.Array(Type.String(), {
            description: 'Array of labels (comma-separated strings)',
            examples: [['support', 'billing']],
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactsListResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('email'),
              Type.Literal('phone_number'),
              Type.Literal('last_activity_at'),
              Type.Literal('-name'),
              Type.Literal('-email'),
              Type.Literal('-phone_number'),
              Type.Literal('-last_activity_at'),
            ]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactsListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          payload: Type.Optional(
            Type.Array(
              Type.Object({
                attribute_key: Type.Optional(Type.String({ description: 'filter attribute name' })),
                filter_operator: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('equal_to'),
                      Type.Literal('not_equal_to'),
                      Type.Literal('contains'),
                      Type.Literal('does_not_contain'),
                    ],
                    { description: 'filter operator name' },
                  ),
                ),
                values: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'array of the attribute values to filter',
                  }),
                ),
                timezone: Type.Optional(
                  Type.String({
                    description:
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    examples: ['America/Sao_Paulo'],
                  }),
                ),
                query_operator: Type.Optional(
                  Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
                    description: 'query operator name',
                  }),
                ),
              }),
              {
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
              },
            ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactInboxesSchema)) },
          },
        },
        '401': {
          description: 'Authentication error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Incorrect payload',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inbox_id: Type.Number({ description: 'The ID of the inbox', examples: [1] }),
          source_id: Type.Optional(Type.String({ description: 'Contact Inbox Source Id' })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactableInboxesResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Incorrect payload',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer(),
                    name: Type.String({ examples: ['Contacts - 2026-11-09'] }),
                    data_type: Type.Literal('contacts'),
                    status: Type.Union([
                      Type.Literal('pending'),
                      Type.Literal('processing'),
                      Type.Literal('completed'),
                      Type.Literal('failed'),
                    ]),
                    export_options: Type.Object(
                      {},
                      {
                        description:
                          'Validated body options with default columns filled in and duplicate columns removed.',
                      },
                    ),
                    processed_records: Type.Integer(),
                    total_records: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    initiated_by: Type.Optional(
                      Type.Union([
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          name: Type.Optional(Type.String()),
                          email: Type.Optional(Type.String()),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    created_at: Type.Optional(Type.String({ format: 'date-time' })),
                    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
                    started_at: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    completed_at: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    artifacts_expired_at: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    stalled: Type.Optional(Type.Boolean()),
                    downloadable: Type.Boolean(),
                    can_rerun: Type.Optional(Type.Boolean()),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.String({ examples: ['Unsupported export options: unexpected.'] }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            column_names: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Contact column names to export. Omitted or empty uses the default columns.',
                default: ['id', 'name', 'email', 'phone_number', 'labels'],
              }),
            ),
            payload: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    attribute_key: Type.String(),
                    attribute_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    filter_operator: Type.String(),
                    query_operator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    custom_attribute_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    values: Type.Array(Type.String(), {
                      description:
                        'Values must match the selected attribute and operator; text attributes require strings.',
                    }),
                    timezone: Type.Optional(
                      Type.String({
                        description: 'IANA timezone for date filters. Omit to use UTC.',
                      }),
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
            label: Type.Optional(
              Type.String({
                description:
                  'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
              }),
            ),
            scope_name: Type.Optional(
              Type.String({
                description: 'Display name for the selection. Does not filter contacts.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactBaseSchema)) },
          },
        },
        '400': {
          description: 'Bad request - invalid contact IDs or contacts cannot be merged',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'One or both contacts not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          base_contact_id: Type.Integer({
            description: 'ID of the contact that will remain after the merge and receive all data',
            examples: [1],
          }),
          mergee_contact_id: Type.Integer({
            description: 'ID of the contact that will be merged into the base contact and deleted',
            examples: [2],
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationRuleSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationRuleSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AutomationRuleCreateUpdatePayloadSchema)),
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
              schema: resolver(toStandardSchemaV1(AutomationRuleSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given rule ID does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'automation rule not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationRuleSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Rule not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AutomationRuleCreateUpdatePayloadSchema)),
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
              schema: resolver(toStandardSchemaV1(PortalSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortalSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PortalCreateUpdatePayloadSchema)),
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
              schema: resolver(toStandardSchemaV1(PortalItemSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given portal slug does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          portal_slug: Type.String(),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(PortalSingleSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Portal not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          portal_slug: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PortalCreateUpdatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CategorySchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          portal_slug: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoryCreateUpdatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ArticleSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          portal_slug: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticleCreateUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    meta: Type.Optional(
                      Type.Object({
                        mine_count: Type.Optional(Type.Number()),
                        unassigned_count: Type.Optional(Type.Number()),
                        assigned_count: Type.Optional(Type.Number()),
                        all_count: Type.Optional(Type.Number()),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('open'),
                Type.Literal('resolved'),
                Type.Literal('pending'),
                Type.Literal('snoozed'),
              ],
              { default: 'open' },
            ),
          ),
          q: Type.Optional(Type.String()),
          inbox_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          team_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationListSchema)) },
          },
        },
        '400': {
          description: 'Bad Request Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assignee_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('me'),
                Type.Literal('unassigned'),
                Type.Literal('all'),
                Type.Literal('assigned'),
              ],
              { default: 'all' },
            ),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('open'),
                Type.Literal('resolved'),
                Type.Literal('pending'),
                Type.Literal('snoozed'),
              ],
              { default: 'open' },
            ),
          ),
          sort_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('last_activity_at_asc'),
                Type.Literal('last_activity_at_desc'),
                Type.Literal('last_message_at_desc'),
                Type.Literal('last_message_at_asc'),
                Type.Literal('created_at_asc'),
                Type.Literal('created_at_desc'),
                Type.Literal('priority_asc'),
                Type.Literal('priority_desc'),
                Type.Literal('waiting_since_asc'),
                Type.Literal('waiting_since_desc'),
                Type.Literal('priority_desc_created_at_asc'),
                Type.Literal('unread'),
              ],
              { default: 'last_activity_at_desc' },
            ),
          ),
          q: Type.Optional(Type.String()),
          inbox_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          team_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number({ description: 'ID of the conversation' })),
                    account_id: Type.Optional(Type.Number({ description: 'Account Id' })),
                    inbox_id: Type.Optional(Type.Number({ description: 'ID of the inbox' })),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConversationCreatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationListSchema)) },
          },
        },
        '400': {
          description: 'Bad Request Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('last_activity_at_asc'),
                Type.Literal('last_activity_at_desc'),
                Type.Literal('last_message_at_desc'),
                Type.Literal('last_message_at_asc'),
                Type.Literal('created_at_asc'),
                Type.Literal('created_at_desc'),
                Type.Literal('priority_asc'),
                Type.Literal('priority_desc'),
                Type.Literal('waiting_since_asc'),
                Type.Literal('waiting_since_desc'),
                Type.Literal('priority_desc_created_at_asc'),
                Type.Literal('unread'),
              ],
              { default: 'last_activity_at_desc' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          payload: Type.Optional(
            Type.Array(
              Type.Object({
                attribute_key: Type.Optional(Type.String({ description: 'filter attribute name' })),
                filter_operator: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('equal_to'),
                      Type.Literal('not_equal_to'),
                      Type.Literal('contains'),
                      Type.Literal('does_not_contain'),
                    ],
                    { description: 'filter operator name' },
                  ),
                ),
                values: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'array of the attribute values to filter',
                  }),
                ),
                timezone: Type.Optional(
                  Type.String({
                    description:
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    examples: ['America/Sao_Paulo'],
                  }),
                ),
                query_operator: Type.Optional(
                  Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
                    description: 'query operator name',
                  }),
                ),
              }),
              {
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
              },
            ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationShowSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ error: Type.String() }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          priority: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('urgent'),
                  Type.Literal('high'),
                  Type.Literal('medium'),
                  Type.Literal('low'),
                ],
                {
                  description:
                    'The priority of the conversation. Set to null to clear the priority.',
                  examples: ['high'],
                },
              ),
              Type.Null(),
            ]),
          ),
          sla_policy_id: Type.Optional(
            Type.Number({
              description: 'The ID of the SLA policy (Available only in Enterprise edition)',
              examples: [1],
            }),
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
                toStandardSchemaV1(
                  Type.Object({
                    meta: Type.Optional(Type.Object({})),
                    payload: Type.Optional(
                      Type.Object({
                        success: Type.Optional(Type.Boolean()),
                        current_status: Type.Optional(
                          Type.Union([
                            Type.Literal('open'),
                            Type.Literal('resolved'),
                            Type.Literal('pending'),
                            Type.Literal('snoozed'),
                          ]),
                        ),
                        conversation_id: Type.Optional(Type.Number()),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Union(
            [
              Type.Literal('open'),
              Type.Literal('resolved'),
              Type.Literal('pending'),
              Type.Literal('snoozed'),
            ],
            { description: 'The status of the conversation', examples: ['open'] },
          ),
          snoozed_until: Type.Optional(
            Type.Number({
              description:
                'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
              examples: [1757506877],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ error: Type.String() }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          priority: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('urgent'),
                  Type.Literal('high'),
                  Type.Literal('medium'),
                  Type.Literal('low'),
                ],
                {
                  description:
                    'The priority of the conversation. Omit or set to null to clear the priority.',
                  examples: ['high'],
                },
              ),
              Type.Null(),
            ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          typing_status: Type.Union([Type.Literal('on'), Type.Literal('off')], {
            description: 'Typing status to set.',
            examples: ['on'],
          }),
          is_private: Type.Optional(
            Type.Boolean({
              description: 'Whether the typing event is for private notes.',
              examples: [false],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationShowSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    custom_attributes: Type.Optional(
                      Type.Object({}, { description: 'The custom attributes of the conversation' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          custom_attributes: Type.Object(
            {},
            {
              description: 'The custom attributes to be set for the conversation',
              examples: [{ order_id: '12345', previous_conversation: '67890' }],
            },
          ),
          merge: Type.Optional(
            Type.Boolean({
              description:
                'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
              default: false,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    custom_attributes: Type.Optional(
                      Type.Object(
                        {},
                        { description: 'The remaining custom attributes of the conversation' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          custom_attributes: Type.Array(Type.String(), {
            description: 'The list of custom attribute keys to remove from the conversation',
            examples: [['order_id', 'previous_conversation']],
          }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assignee_id: Type.Optional(
            Type.Number({ description: 'Id of the assignee user', examples: [1] }),
          ),
          team_id: Type.Optional(
            Type.Number({
              description:
                'Id of the team. If the assignee_id is present, this param would be ignored',
              examples: [1],
            }),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationLabelsSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConversationLabelsSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          labels: Type.Array(Type.String(), {
            description: 'Array of labels (comma-separated strings)',
            examples: [['support', 'billing']],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(ReportingEventSchema, {
                    description: 'Array of reporting events for the conversation',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrandedEmailLayoutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrandedEmailLayoutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'Validation failed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountBrandedEmailLayoutPayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(InboxSchema, { description: 'Array of inboxes' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InboxSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InboxCreatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InboxSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InboxSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InboxUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Native or Twilio WhatsApp message templates available for the inbox',
                      }),
                    ),
                    meta: Type.Optional(
                      Type.Object({
                        last_sync_attempt_at: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'Time when template synchronization was last attempted',
                            }),
                            Type.Null(),
                          ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'The inbox is not a WhatsApp inbox',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.Optional(Type.String()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentBotSchema)) } },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found, Agent bot not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found, Agent bot not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ agent_bot: Type.Number({ description: 'Agent bot ID', examples: [1] }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(AgentSchema, { description: 'Array of all active agents' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          inbox_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(AgentSchema, { description: 'Array of all active agents' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'User must exist',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inbox_id: Type.Integer({ description: 'The ID of the inbox', examples: [1] }),
          user_ids: Type.Array(Type.Integer(), {
            description: 'IDs of users to be added to the inbox',
            examples: [[1]],
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'User must exist',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inbox_id: Type.String({ description: 'The ID of the inbox' }),
          user_ids: Type.Array(Type.Integer(), {
            description: 'IDs of users to be deleted from the inbox',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(AgentSchema, { description: 'Array of all active agents' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Inbox not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'User must exist',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inbox_id: Type.String({ description: 'The ID of the inbox', examples: [1] }),
          user_ids: Type.Array(Type.Integer(), {
            description: 'IDs of users to be added to the inbox',
            examples: [[1]],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(LabelSchema, { description: 'Array of labels' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LabelCreateUpdatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given label ID does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The label does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LabelCreateUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    meta: Type.Optional(
                      Type.Object({
                        labels: Type.Optional(Type.Array(Type.String())),
                        additional_attributes: Type.Optional(Type.Object({})),
                        contact: Type.Optional(ContactSchema),
                        assignee: Type.Optional(AgentSchema),
                        agent_last_seen_at: Type.Optional(
                          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                        ),
                        assignee_last_seen_at: Type.Optional(
                          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                        ),
                      }),
                    ),
                    payload: Type.Optional(
                      Type.Array(MessageSchema, { description: 'Array of messages' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([GenericIdSchema, MessageSchema])),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Conversation not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConversationMessageCreatePayloadSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            content: Type.Optional(
              Type.String({
                description: 'The content of the message',
                examples: ['Here is the screenshot'],
              }),
            ),
            message_type: Type.Optional(
              Type.Union([Type.Literal('outgoing'), Type.Literal('incoming')], {
                description: 'The type of the message',
                examples: ['outgoing'],
              }),
            ),
            private: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            content_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('text'),
                  Type.Literal('input_email'),
                  Type.Literal('cards'),
                  Type.Literal('input_select'),
                  Type.Literal('form'),
                  Type.Literal('article'),
                ],
                { description: 'Content type of the message', examples: ['text'] },
              ),
            ),
            content_attributes: Type.Optional(
              Type.Object(
                {},
                { description: 'Attributes based on the content type', examples: [{}] },
              ),
            ),
            'attachments[]': Type.Optional(
              Type.Array(Type.String(), { description: 'Files to attach to the message' }),
            ),
          },
          {
            description: 'Form data payload for creating a message with file attachments.',
            examples: [
              {
                content: 'Here is the screenshot',
                message_type: 'outgoing',
                private: false,
                'attachments[]': ['screenshot.png'],
              },
            ],
          },
        ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The message or conversation does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          message_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([GenericIdSchema, MessageSchema])),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '403': {
          description: 'The message does not belong to an API channel inbox',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The message or conversation does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          conversation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          message_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Union(
            [
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('read'),
              Type.Literal('failed'),
            ],
            { description: 'The new status of the message' },
          ),
          external_error: Type.Optional(
            Type.String({ description: 'Error description, stored only when status is failed' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    payload: Type.Optional(
                      Type.Array(IntegrationsAppSchema, {
                        description: 'Array of Integration apps',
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Url not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationsHookSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IntegrationsHookCreatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The hook does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          hook_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationsHookSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          hook_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IntegrationsHookUpdatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          profile: Type.Object({
            name: Type.Optional(Type.String()),
            email: Type.Optional(Type.String()),
            display_name: Type.Optional(Type.String()),
            message_signature: Type.Optional(Type.String()),
            phone_number: Type.Optional(Type.String()),
            current_password: Type.Optional(Type.String()),
            password: Type.Optional(Type.String()),
            password_confirmation: Type.Optional(Type.String()),
            ui_settings: Type.Optional(Type.Object({})),
          }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          profile: Type.Object({
            name: Type.Optional(Type.String()),
            email: Type.Optional(Type.String()),
            display_name: Type.Optional(Type.String()),
            message_signature: Type.Optional(Type.String()),
            phone_number: Type.Optional(Type.String()),
            current_password: Type.Optional(Type.String()),
            password: Type.Optional(Type.String()),
            password_confirmation: Type.Optional(Type.String()),
            avatar: Type.Optional(Type.String()),
            ui_settings: Type.Optional(Type.Object({})),
          }),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Array(TeamSchema, { description: 'Array of teams' })),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TeamCreateUpdatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given team ID does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The team does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TeamCreateUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Array(AgentSchema, { description: 'Array of all agents in the team' }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Team not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(AgentSchema, { description: 'Array of all active agents' }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Team not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'User must exist',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_ids: Type.Array(Type.Integer(), {
            description: 'IDs of users to be added to the team',
            examples: [[1]],
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Team not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'User must exist',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_ids: Type.Array(Type.Integer(), {
            description: 'IDs of users to be deleted from the team',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(AgentSchema, { description: 'Array of all agents in the team' }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'Team not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '422': {
          description: 'User must exist',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_ids: Type.Array(Type.Integer(), {
            description: 'IDs of users to be added to the team',
            examples: [[1]],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(CustomFilterSchema, { description: 'Array of custom filters' }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter_type: Type.Optional(
            Type.Union([
              Type.Literal('conversation'),
              Type.Literal('contact'),
              Type.Literal('report'),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFilterSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter_type: Type.Optional(
            Type.Union([
              Type.Literal('conversation'),
              Type.Literal('contact'),
              Type.Literal('report'),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomFilterCreateUpdatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFilterSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The given team ID does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          custom_filter_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'The custom filter does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          custom_filter_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFilterSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          custom_filter_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomFilterCreateUpdatePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Array(WebhookSchema, { description: 'Array of webhook objects' }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebhookCreateUpdatePayloadSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '404': {
          description: 'The webhook does not exist in the account',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          webhook_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          webhook_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebhookCreateUpdatePayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReportingEventsListResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Access denied - Only administrators can access this endpoint',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          inbox_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          user_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      value: Type.Optional(Type.String()),
                      timestamp: Type.Optional(Type.Number()),
                    }),
                    { description: 'Array of date based conversation statistics' },
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'reports not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metric: Type.Union([
            Type.Literal('conversations_count'),
            Type.Literal('incoming_messages_count'),
            Type.Literal('outgoing_messages_count'),
            Type.Literal('avg_first_response_time'),
            Type.Literal('avg_resolution_time'),
            Type.Literal('resolutions_count'),
          ]),
          type: Type.Union([
            Type.Literal('account'),
            Type.Literal('agent'),
            Type.Literal('inbox'),
            Type.Literal('label'),
            Type.Literal('team'),
          ]),
          id: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountSummarySchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'reports not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('account'),
            Type.Literal('agent'),
            Type.Literal('inbox'),
            Type.Literal('label'),
            Type.Literal('team'),
          ]),
          id: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      open: Type.Optional(Type.Number()),
                      unattended: Type.Optional(Type.Number()),
                      unassigned: Type.Optional(Type.Number()),
                    },
                    { description: 'Object of account conversation metrics' },
                  ),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'reports not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ type: Type.Literal('account') }))),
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
                toStandardSchemaV1(
                  Type.Array(AgentConversationMetricsSchema, {
                    description: 'Array of agent based conversation metrics',
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '404': {
          description: 'reports not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.Literal('agent'), user_id: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelSummarySchema)) },
          },
        },
        '400': {
          description: 'Date range exceeds 6 months limit',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ since: Type.Optional(Type.String()), until: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboxSummarySchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          business_hours: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentSummarySchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          business_hours: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeamSummarySchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          business_hours: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(FirstResponseTimeDistributionSchema)),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ since: Type.Optional(Type.String()), until: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboxLabelMatrixSchema)) },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          inbox_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          label_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OutgoingMessagesCountSchema)),
            },
          },
        },
        '403': {
          description: 'Access denied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          group_by: Type.Union([
            Type.Literal('agent'),
            Type.Literal('team'),
            Type.Literal('inbox'),
            Type.Literal('label'),
          ]),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CampaignSchema))),
            },
          },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
        '422': { description: 'Campaign validation failed' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignCreatePayloadSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
        '401': { description: 'Authentication failed or the user is not an account administrator' },
        '403': { description: 'API access is disabled for the account' },
        '422': { description: 'Campaign validation failed' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
