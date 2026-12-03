import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AgentCompactSchema,
  AsanaNamedResourceSchema,
  AuditLogEventSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EventResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  RecordItemCompactSchema,
  TableCompactSchema,
  TagCompactSchema,
  TagCreateTagForWorkspaceRequestSchema,
  TagResponseSchema,
  TaskCompactSchema,
  TaskResponseSchema,
  TeamCompactSchema,
  UserCompactSchema,
  UserUpdateRequestSchema,
  UserBaseResponseSchema,
  UserResponseSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
  AiStudioRunResponseSchema,
  AiStudioSeatResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspace_gid/agents',
    describeRoute({
      summary: 'Get a list of agents in a workspace',
      description:
        'Returns the compact records of agents (AI Teammates) configured. Use `opt_fields` to request additional fields in the workspace.',
      tags: ['Agents'],
      operationId: 'getAgentsForWorkspace',
      responses: {
        '200': {
          description: "Successfully retrieved the requested workspace's agents.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AgentCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'behavior_guidance',
                'description',
                'name',
                'offset',
                'path',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'resource_subtype',
                'uri',
                'workspace',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/ai_studio/runs',
    describeRoute({
      summary: 'Get AI Studio credit utilization',
      description:
        'Returns one row per AI Studio run (rule execution) for the workspace, in ascending order (oldest first) so that incremental consumers can poll forward. Each row describes what ran, who it is attributed to, the model used, and the credits consumed.\n\nCredit data is available from January 8th, 2025 onward, and is queryable for the full history since then (there is no limit on how far back you can query). A `start_at` earlier than January 8th, 2025 is silently clamped; it is not an error.\n\nThe list is always [paginated](/docs/pagination). When more results exist, the response includes a `next_page` with an `offset` that can be used to retrieve the next set of rows. The row `gid` is stable and can be used to de-duplicate rows across incremental loads.\n\nThis endpoint is restricted to [service accounts](https://help.asana.com/s/article/service-accounts) in organizations licensed for AI Studio.',
      tags: ['AI Studio usage API'],
      operationId: 'getAiStudioRuns',
      responses: {
        '200': {
          description: 'Successfully retrieved AI Studio credit utilization rows.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AiStudioRunResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        division_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/ai_studio/seats',
    describeRoute({
      summary: 'Get AI Studio seats',
      description:
        'Returns a current snapshot of AI Studio seat allocations for the workspace — who has access, at what license tier, and the state of each seat. This is a point-in-time snapshot; customers build their own history tables on top of periodic pulls.\n\nThe list is always [paginated](/docs/pagination). When more results exist, the response includes a `next_page` with an `offset` that can be used to retrieve the next set of rows.\n\nThis endpoint is restricted to [service accounts](https://help.asana.com/s/article/service-accounts) in organizations licensed for AI Studio.',
      tags: ['AI Studio usage API'],
      operationId: 'getAiStudioSeats',
      responses: {
        '200': {
          description: 'Successfully retrieved AI Studio seats.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AiStudioSeatResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        state: z.enum(['active', 'revoked']).exactOptional(),
        division_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/audit_log_events',
    describeRoute({
      summary: 'Get audit log events',
      description:
        'Retrieve the audit log events that have been captured in your domain.\n\nThis endpoint will return a list of [AuditLogEvent](/reference/audit-log-api) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.\n\nThere are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/reference/audit-log-api) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.\n\nThe list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.\n\n*Note: If the filters you provided match events in your domain and `next_page` is present in the response, we will continue to send `next_page` on subsequent requests even when there are no more events that match the filters. This was put in place so that you can implement an audit log stream that will return future events that match these filters. If you are not interested in future events that match the filters you have defined, you can rely on checking empty `data` response for the end of current events that match your filters.*\n\nWhen no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/reference/audit-log-api) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.',
      tags: ['Audit log API'],
      operationId: 'getAuditLogEvents',
      responses: {
        '200': {
          description: 'AuditLogEvents were successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AuditLogEventSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        event_type: z.string().exactOptional(),
        actor_type: z
          .enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'])
          .exactOptional(),
        actor_gid: z.string().exactOptional(),
        resource_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/custom_fields',
    describeRoute({
      summary: "Get a workspace's custom fields",
      description:
        '<b>Required scope: </b><code>custom_fields:read</code>\n\nReturns a list of the compact representation of all of the custom fields in a workspace.',
      tags: ['Custom fields'],
      operationId: 'getCustomFieldsForWorkspace',
      responses: {
        '200': {
          description: 'Successfully retrieved all custom fields for the given workspace.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(CustomFieldResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'asana_created_field',
                'created_by',
                'created_by.name',
                'currency_code',
                'custom_label',
                'custom_label_position',
                'date_value',
                'date_value.date',
                'date_value.date_time',
                'default_access_level',
                'description',
                'display_value',
                'enabled',
                'enum_options',
                'enum_options.color',
                'enum_options.enabled',
                'enum_options.name',
                'enum_value',
                'enum_value.color',
                'enum_value.enabled',
                'enum_value.name',
                'format',
                'has_notifications_enabled',
                'html_text_value',
                'id_prefix',
                'input_restrictions',
                'is_formula_field',
                'is_global_to_workspace',
                'is_lookup_field',
                'is_value_read_only',
                'multi_enum_values',
                'multi_enum_values.color',
                'multi_enum_values.enabled',
                'multi_enum_values.name',
                'name',
                'number_value',
                'offset',
                'path',
                'people_value',
                'people_value.name',
                'precision',
                'privacy_setting',
                'reference_value',
                'reference_value.name',
                'representation_type',
                'resource_subtype',
                'text_value',
                'type',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/projects',
    describeRoute({
      summary: 'Get all projects in a workspace',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for all projects in the workspace.\n*Note: This endpoint may timeout for large domains. To fetch projects shared with a specific team, use `GET /memberships` with `member` set to the team GID and `resource_subtype` set to `project_membership`.*',
      tags: ['Projects'],
      operationId: 'getProjectsForWorkspace',
      responses: {
        '200': {
          description: "Successfully retrieved the requested workspace's projects.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(ProjectCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'archived',
                'color',
                'completed',
                'completed_at',
                'completed_by',
                'completed_by.name',
                'created_at',
                'created_from_template',
                'created_from_template.name',
                'current_status',
                'current_status.author',
                'current_status.author.name',
                'current_status.color',
                'current_status.created_at',
                'current_status.created_by',
                'current_status.created_by.name',
                'current_status.html_text',
                'current_status.modified_at',
                'current_status.text',
                'current_status.title',
                'current_status_update',
                'current_status_update.resource_subtype',
                'current_status_update.title',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.asana_created_field',
                'custom_field_settings.custom_field.created_by',
                'custom_field_settings.custom_field.created_by.name',
                'custom_field_settings.custom_field.currency_code',
                'custom_field_settings.custom_field.custom_label',
                'custom_field_settings.custom_field.custom_label_position',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.default_access_level',
                'custom_field_settings.custom_field.description',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.format',
                'custom_field_settings.custom_field.has_notifications_enabled',
                'custom_field_settings.custom_field.html_text_value',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_global_to_workspace',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.is_value_read_only',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.people_value',
                'custom_field_settings.custom_field.people_value.name',
                'custom_field_settings.custom_field.precision',
                'custom_field_settings.custom_field.privacy_setting',
                'custom_field_settings.custom_field.reference_value',
                'custom_field_settings.custom_field.reference_value.name',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.resource_subtype',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'custom_field_settings.parent',
                'custom_field_settings.parent.name',
                'custom_field_settings.parent.resource_subtype',
                'custom_field_settings.project',
                'custom_field_settings.project.name',
                'custom_field_settings.project.resource_subtype',
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'custom_type',
                'custom_type.asana_created_type_identifier',
                'custom_type.name',
                'default_access_level',
                'default_view',
                'due_date',
                'due_on',
                'followers',
                'followers.name',
                'html_notes',
                'icon',
                'members',
                'members.name',
                'minimum_access_level_for_customization',
                'minimum_access_level_for_sharing',
                'modified_at',
                'name',
                'notes',
                'offset',
                'owner',
                'path',
                'permalink_url',
                'privacy_setting',
                'project_brief',
                'public',
                'resource_subtype',
                'start_on',
                'team',
                'team.name',
                'uri',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/projects',
    describeRoute({
      summary: 'Create a project in a workspace',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a project in the workspace.\n\nIf the workspace for your project is an organization, you must also\nsupply a team to share the project with.\n\nReturns the full record of the newly created project.',
      tags: ['Projects'],
      operationId: 'createProjectForWorkspace',
      responses: {
        '201': {
          description: 'Successfully created a new project in the specified workspace.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: ProjectResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'archived',
                'color',
                'completed',
                'completed_at',
                'completed_by',
                'completed_by.name',
                'created_at',
                'created_from_template',
                'created_from_template.name',
                'current_status',
                'current_status.author',
                'current_status.author.name',
                'current_status.color',
                'current_status.created_at',
                'current_status.created_by',
                'current_status.created_by.name',
                'current_status.html_text',
                'current_status.modified_at',
                'current_status.text',
                'current_status.title',
                'current_status_update',
                'current_status_update.resource_subtype',
                'current_status_update.title',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.asana_created_field',
                'custom_field_settings.custom_field.created_by',
                'custom_field_settings.custom_field.created_by.name',
                'custom_field_settings.custom_field.currency_code',
                'custom_field_settings.custom_field.custom_label',
                'custom_field_settings.custom_field.custom_label_position',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.default_access_level',
                'custom_field_settings.custom_field.description',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.format',
                'custom_field_settings.custom_field.has_notifications_enabled',
                'custom_field_settings.custom_field.html_text_value',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_global_to_workspace',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.is_value_read_only',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.people_value',
                'custom_field_settings.custom_field.people_value.name',
                'custom_field_settings.custom_field.precision',
                'custom_field_settings.custom_field.privacy_setting',
                'custom_field_settings.custom_field.reference_value',
                'custom_field_settings.custom_field.reference_value.name',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.resource_subtype',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'custom_field_settings.parent',
                'custom_field_settings.parent.name',
                'custom_field_settings.parent.resource_subtype',
                'custom_field_settings.project',
                'custom_field_settings.project.name',
                'custom_field_settings.project.resource_subtype',
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'custom_type',
                'custom_type.asana_created_type_identifier',
                'custom_type.name',
                'default_access_level',
                'default_view',
                'due_date',
                'due_on',
                'followers',
                'followers.name',
                'html_notes',
                'icon',
                'members',
                'members.name',
                'minimum_access_level_for_customization',
                'minimum_access_level_for_sharing',
                'modified_at',
                'name',
                'notes',
                'owner',
                'permalink_url',
                'privacy_setting',
                'project_brief',
                'public',
                'resource_subtype',
                'start_on',
                'team',
                'team.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: ProjectRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/projects/search',
    describeRoute({
      summary: 'Search projects in a workspace',
      description:
        "<b>Required scope: </b><code>projects:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, the Asana API has a project search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace\n- The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a project that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\nBecause of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple projects](/reference/getprojects) instead.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n\n\nFor example, if the gid of the custom field is 12345, the query parameter to find projects where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field",
      tags: ['Projects'],
      operationId: 'searchProjectsForWorkspace',
      responses: {
        '200': {
          description: 'Successfully retrieved matching projects.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        sort_by: z
          .enum(['due_date', 'created_at', 'completed_at', 'modified_at', 'relevance'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
        completed: z.stringbool().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'owner.any': z.string().exactOptional(),
        'members.any': z.string().exactOptional(),
        'members.not': z.string().exactOptional(),
        'portfolios.any': z.string().exactOptional(),
        completed_on: z.iso.date().nullable().exactOptional(),
        'completed_on.before': z.iso.date().exactOptional(),
        'completed_on.after': z.iso.date().exactOptional(),
        'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        due_on: z.iso.date().nullable().exactOptional(),
        'due_on.before': z.iso.date().exactOptional(),
        'due_on.after': z.iso.date().exactOptional(),
        'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        start_on: z.iso.date().nullable().exactOptional(),
        'start_on.before': z.iso.date().exactOptional(),
        'start_on.after': z.iso.date().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'archived',
                'color',
                'completed',
                'completed_at',
                'completed_by',
                'completed_by.name',
                'created_at',
                'created_from_template',
                'created_from_template.name',
                'current_status',
                'current_status.author',
                'current_status.author.name',
                'current_status.color',
                'current_status.created_at',
                'current_status.created_by',
                'current_status.created_by.name',
                'current_status.html_text',
                'current_status.modified_at',
                'current_status.text',
                'current_status.title',
                'current_status_update',
                'current_status_update.resource_subtype',
                'current_status_update.title',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.asana_created_field',
                'custom_field_settings.custom_field.created_by',
                'custom_field_settings.custom_field.created_by.name',
                'custom_field_settings.custom_field.currency_code',
                'custom_field_settings.custom_field.custom_label',
                'custom_field_settings.custom_field.custom_label_position',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.default_access_level',
                'custom_field_settings.custom_field.description',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.format',
                'custom_field_settings.custom_field.has_notifications_enabled',
                'custom_field_settings.custom_field.html_text_value',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_global_to_workspace',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.is_value_read_only',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.people_value',
                'custom_field_settings.custom_field.people_value.name',
                'custom_field_settings.custom_field.precision',
                'custom_field_settings.custom_field.privacy_setting',
                'custom_field_settings.custom_field.reference_value',
                'custom_field_settings.custom_field.reference_value.name',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.resource_subtype',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'custom_field_settings.parent',
                'custom_field_settings.parent.name',
                'custom_field_settings.parent.resource_subtype',
                'custom_field_settings.project',
                'custom_field_settings.project.name',
                'custom_field_settings.project.resource_subtype',
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'custom_type',
                'custom_type.asana_created_type_identifier',
                'custom_type.name',
                'default_access_level',
                'default_view',
                'due_date',
                'due_on',
                'followers',
                'followers.name',
                'html_notes',
                'icon',
                'members',
                'members.name',
                'minimum_access_level_for_customization',
                'minimum_access_level_for_sharing',
                'modified_at',
                'name',
                'notes',
                'owner',
                'permalink_url',
                'privacy_setting',
                'project_brief',
                'public',
                'resource_subtype',
                'start_on',
                'team',
                'team.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/records/search',
    describeRoute({
      summary: 'Search records in a workspace',
      description:
        "<b>Required scope: </b><code>records:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, this endpoint allows you to build complex filters to find and retrieve records across all of a workspace's tables.\nCustom field filters are also supported, using the same `custom_fields.{gid}.*` query parameters documented for [task search](/reference/searchtasksforworkspace).\n#### Premium access\nLike task search, this endpoint is only available to premium Asana users. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana are forwarded to our search infrastructure to be indexed, which can take between 10 and 60 seconds to complete under normal operation. If you need read-your-write behavior, use [Get records in a table](/reference/getrecordsfortable) instead.",
      tags: ['Records'],
      operationId: 'searchRecordsForWorkspace',
      responses: {
        '200': {
          description: 'Successfully retrieved the matching records.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(RecordItemCompactSchema).exactOptional() }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['records:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'followers.any': z.string().exactOptional(),
        'followers.not': z.string().exactOptional(),
        'tables.any': z.string().exactOptional(),
        'tables.not': z.string().exactOptional(),
        'tables.all': z.string().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        sort_by: z.enum(['created_at', 'modified_at']).default('modified_at').exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'comment_count',
                'created_at',
                'created_by',
                'created_by.name',
                'custom_fields',
                'custom_fields.asana_created_field',
                'custom_fields.created_by',
                'custom_fields.created_by.name',
                'custom_fields.currency_code',
                'custom_fields.custom_label',
                'custom_fields.custom_label_position',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.default_access_level',
                'custom_fields.description',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.format',
                'custom_fields.has_notifications_enabled',
                'custom_fields.html_text_value',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_global_to_workspace',
                'custom_fields.is_lookup_field',
                'custom_fields.is_value_read_only',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.people_value',
                'custom_fields.people_value.name',
                'custom_fields.precision',
                'custom_fields.privacy_setting',
                'custom_fields.reference_value',
                'custom_fields.reference_value.name',
                'custom_fields.representation_type',
                'custom_fields.resource_subtype',
                'custom_fields.text_value',
                'custom_fields.type',
                'default_access_level',
                'deleted_at',
                'is_in_archived_table',
                'modified_at',
                'name',
                'permalink_url',
                'table',
                'table.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tables',
    describeRoute({
      summary: 'Get tables in a workspace',
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns the compact table records for all tables in the given workspace.',
      tags: ['Tables'],
      operationId: 'getTablesForWorkspace',
      responses: {
        '200': {
          description: "Successfully retrieved the requested workspace's tables.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TableCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'default_access_level',
                'modified_at',
                'name',
                'offset',
                'path',
                'uri',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tags',
    describeRoute({
      summary: 'Get tags in a workspace',
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      tags: ['Tags'],
      operationId: 'getTagsForWorkspace',
      responses: {
        '200': {
          description: 'Successfully retrieved the specified set of tags.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TagCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'color',
                'created_at',
                'followers',
                'followers.name',
                'name',
                'notes',
                'offset',
                'path',
                'permalink_url',
                'uri',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/tags',
    describeRoute({
      summary: 'Create a tag in a workspace',
      description:
        '<b>Required scope: </b><code>tags:write</code>\n\nCreates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
      tags: ['Tags'],
      operationId: 'createTagForWorkspace',
      responses: {
        '201': {
          description: 'Successfully created the newly specified tag.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TagResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:write'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'color',
                'created_at',
                'followers',
                'followers.name',
                'name',
                'notes',
                'permalink_url',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: TagCreateTagForWorkspaceRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tasks/custom_id/:custom_id',
    describeRoute({
      summary: 'Get a task for a given custom ID',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>effective_memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type_status_option</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>actual_time_minutes</code></td>\n    <td><code>time_tracking_entries:read</code></td>\n  </tr>\n</table>\n\nReturns a task given a custom ID shortcode.',
      tags: ['Tasks'],
      operationId: 'getTaskForCustomID',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
      responses: {
        '200': {
          description: 'Successfully retrieved task for given custom ID.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ workspace_gid: z.string(), custom_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tasks/search',
    describeRoute({
      summary: 'Search tasks in a workspace',
      description:
        "<b>Required scope: </b><code>tasks:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace\n- The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\nBecause of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple tasks](/reference/gettasks) instead.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.value | Date | ISO 8601 date string (yyyy-mm-dd) |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n| custom_fields.{gid}.before | Date only | ISO 8601 date string (yyyy-mm-dd) |\n| custom_fields.{gid}.after | Date only | ISO 8601 date string (yyyy-mm-dd) |\n\n\nFor example, if the gid of the custom field is 12345, the query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`. To find tasks with a date custom field before April 21, 2026, use `custom_fields.12345.before=2026-04-21`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field\n\n#### Custom task type parameters\n| Parameter name | Accepted type |\n|---|---|\n| custom_types.{gid}.custom_type_status_option.gid | Enum option GID |\n\nThis parameter filters tasks by their custom task status option. The `{gid}` is the GID of the custom task type, and the value is the GID of a valid status option for that type's status field.\n\n**Requirements**:\n- `resource_subtype=custom` must be set when using this parameter.\n- Only one `custom_types.*` parameter may be specified per request.\n- The provided custom task type GID must reference a valid custom object type.\n- The status option GID must be a valid option for the custom type's status field.\n- Cannot be combined with `custom_fields.{status_field_gid}.value` when `{status_field_gid}` is the status field belonging to the same custom task type.\n\nFor example, to find custom tasks of type `12345` with status option `67890`: `custom_types.12345.custom_type_status_option.gid=67890&resource_subtype=custom`.\n\n*Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*",
      tags: ['Tasks'],
      operationId: 'searchTasksForWorkspace',
      responses: {
        '200': {
          description: "Successfully retrieved the section's tasks.",
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        resource_subtype: z
          .enum(['default_task', 'milestone', 'approval', 'custom'])
          .default('milestone')
          .exactOptional(),
        'assignee.any': z.string().exactOptional(),
        'assignee.not': z.string().exactOptional(),
        'portfolios.any': z.string().exactOptional(),
        'projects.any': z.string().exactOptional(),
        'projects.not': z.string().exactOptional(),
        'projects.all': z.string().exactOptional(),
        'sections.any': z.string().exactOptional(),
        'sections.not': z.string().exactOptional(),
        'sections.all': z.string().exactOptional(),
        'tags.any': z.string().exactOptional(),
        'tags.not': z.string().exactOptional(),
        'tags.all': z.string().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'followers.any': z.string().exactOptional(),
        'followers.not': z.string().exactOptional(),
        'created_by.any': z.string().exactOptional(),
        'created_by.not': z.string().exactOptional(),
        'assigned_by.any': z.string().exactOptional(),
        'assigned_by.not': z.string().exactOptional(),
        'liked_by.not': z.string().exactOptional(),
        'commented_on_by.not': z.string().exactOptional(),
        'due_on.before': z.iso.date().exactOptional(),
        'due_on.after': z.iso.date().exactOptional(),
        due_on: z.iso.date().nullable().exactOptional(),
        'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'start_on.before': z.iso.date().exactOptional(),
        'start_on.after': z.iso.date().exactOptional(),
        start_on: z.iso.date().nullable().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_on.before': z.iso.date().exactOptional(),
        'completed_on.after': z.iso.date().exactOptional(),
        completed_on: z.iso.date().nullable().exactOptional(),
        'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_on.before': z.iso.date().exactOptional(),
        'modified_on.after': z.iso.date().exactOptional(),
        modified_on: z.iso.date().nullable().exactOptional(),
        'modified_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        is_blocking: z.stringbool().exactOptional(),
        is_blocked: z.stringbool().exactOptional(),
        has_attachment: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        is_subtask: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at', 'relevance'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'actual_time_minutes',
                'approval_status',
                'assigned_by',
                'assigned_by.name',
                'assignee',
                'assignee.name',
                'assignee_section',
                'assignee_section.name',
                'assignee_status',
                'completed',
                'completed_at',
                'completed_by',
                'completed_by.name',
                'created_at',
                'created_by',
                'custom_fields',
                'custom_fields.asana_created_field',
                'custom_fields.created_by',
                'custom_fields.created_by.name',
                'custom_fields.currency_code',
                'custom_fields.custom_label',
                'custom_fields.custom_label_position',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.default_access_level',
                'custom_fields.description',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.format',
                'custom_fields.has_notifications_enabled',
                'custom_fields.html_text_value',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_global_to_workspace',
                'custom_fields.is_lookup_field',
                'custom_fields.is_value_read_only',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.people_value',
                'custom_fields.people_value.name',
                'custom_fields.precision',
                'custom_fields.privacy_setting',
                'custom_fields.reference_value',
                'custom_fields.reference_value.name',
                'custom_fields.representation_type',
                'custom_fields.resource_subtype',
                'custom_fields.text_value',
                'custom_fields.type',
                'custom_type',
                'custom_type.asana_created_type_identifier',
                'custom_type.name',
                'custom_type_status_option',
                'custom_type_status_option.name',
                'dependencies',
                'dependents',
                'due_at',
                'due_on',
                'effective_memberships',
                'external',
                'external.data',
                'followers',
                'followers.name',
                'has_subtasks_date_mismatch',
                'hearted',
                'hearts',
                'hearts.user',
                'hearts.user.name',
                'html_notes',
                'is_rendered_as_separator',
                'liked',
                'likes',
                'likes.user',
                'likes.user.name',
                'memberships',
                'memberships.project',
                'memberships.project.name',
                'memberships.project.resource_subtype',
                'memberships.section',
                'memberships.section.name',
                'modified_at',
                'name',
                'notes',
                'num_hearts',
                'num_likes',
                'num_subtasks',
                'parent',
                'parent.created_by',
                'parent.name',
                'parent.resource_subtype',
                'permalink_url',
                'projects',
                'projects.name',
                'projects.resource_subtype',
                'resource_subtype',
                'start_at',
                'start_on',
                'tags',
                'tags.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/teams',
    describeRoute({
      summary: 'Get teams in a workspace',
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams in the workspace visible to the authorized user.',
      tags: ['Teams'],
      operationId: 'getTeamsForWorkspace',
      responses: {
        '200': {
          description:
            'Returns the team records for all teams in the organization or workspace accessible to the authenticated user.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TeamCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['teams:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_field_settings',
                'custom_field_settings.custom_field',
                'custom_field_settings.custom_field.asana_created_field',
                'custom_field_settings.custom_field.created_by',
                'custom_field_settings.custom_field.created_by.name',
                'custom_field_settings.custom_field.currency_code',
                'custom_field_settings.custom_field.custom_label',
                'custom_field_settings.custom_field.custom_label_position',
                'custom_field_settings.custom_field.date_value',
                'custom_field_settings.custom_field.date_value.date',
                'custom_field_settings.custom_field.date_value.date_time',
                'custom_field_settings.custom_field.default_access_level',
                'custom_field_settings.custom_field.description',
                'custom_field_settings.custom_field.display_value',
                'custom_field_settings.custom_field.enabled',
                'custom_field_settings.custom_field.enum_options',
                'custom_field_settings.custom_field.enum_options.color',
                'custom_field_settings.custom_field.enum_options.enabled',
                'custom_field_settings.custom_field.enum_options.name',
                'custom_field_settings.custom_field.enum_value',
                'custom_field_settings.custom_field.enum_value.color',
                'custom_field_settings.custom_field.enum_value.enabled',
                'custom_field_settings.custom_field.enum_value.name',
                'custom_field_settings.custom_field.format',
                'custom_field_settings.custom_field.has_notifications_enabled',
                'custom_field_settings.custom_field.html_text_value',
                'custom_field_settings.custom_field.id_prefix',
                'custom_field_settings.custom_field.input_restrictions',
                'custom_field_settings.custom_field.is_formula_field',
                'custom_field_settings.custom_field.is_global_to_workspace',
                'custom_field_settings.custom_field.is_lookup_field',
                'custom_field_settings.custom_field.is_value_read_only',
                'custom_field_settings.custom_field.multi_enum_values',
                'custom_field_settings.custom_field.multi_enum_values.color',
                'custom_field_settings.custom_field.multi_enum_values.enabled',
                'custom_field_settings.custom_field.multi_enum_values.name',
                'custom_field_settings.custom_field.name',
                'custom_field_settings.custom_field.number_value',
                'custom_field_settings.custom_field.people_value',
                'custom_field_settings.custom_field.people_value.name',
                'custom_field_settings.custom_field.precision',
                'custom_field_settings.custom_field.privacy_setting',
                'custom_field_settings.custom_field.reference_value',
                'custom_field_settings.custom_field.reference_value.name',
                'custom_field_settings.custom_field.representation_type',
                'custom_field_settings.custom_field.resource_subtype',
                'custom_field_settings.custom_field.text_value',
                'custom_field_settings.custom_field.type',
                'custom_field_settings.is_important',
                'custom_field_settings.parent',
                'custom_field_settings.parent.name',
                'custom_field_settings.parent.resource_subtype',
                'custom_field_settings.project',
                'custom_field_settings.project.name',
                'custom_field_settings.project.resource_subtype',
                'description',
                'edit_team_name_or_description_access_level',
                'edit_team_visibility_or_trash_team_access_level',
                'endorsed',
                'guest_invite_management_access_level',
                'html_description',
                'join_request_management_access_level',
                'member_invite_management_access_level',
                'name',
                'offset',
                'organization',
                'organization.name',
                'path',
                'permalink_url',
                'team_content_management_access_level',
                'team_member_removal_access_level',
                'uri',
                'visibility',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/typeahead',
    describeRoute({
      summary: 'Get objects via typeahead',
      description:
        "<b>Required scope: </b><code>workspaces.typeahead:read</code>\n\nRetrieves objects in the workspace based via an auto-completion/typeahead\nsearch algorithm. This feature is meant to provide results quickly, so do\nnot rely on this API to provide extremely accurate search results. The\nresult set is limited to a single page of results with a maximum size, so\nyou won’t be able to fetch large numbers of results.\n\nThe typeahead search API provides search for objects from a single\nworkspace. This endpoint should be used to query for objects when\ncreating an auto-completion/typeahead search feature. This API is meant\nto provide results quickly and should not be relied upon for accurate or\nexhaustive search results. The results sets are limited in size and\ncannot be paginated.\n\nQueries return a compact representation of each object which is typically\nthe gid and name fields. Interested in a specific set of fields or all of\nthe fields?! Of course you are. Use field selectors to manipulate what\ndata is included in a response.\n\nResources with type `user` are returned in order of most contacted to\nleast contacted. This is determined by task assignments, adding the user\nto projects, and adding the user as a follower to tasks, messages,\netc.\n\nResources with type `project` are returned in order of recency. This is\ndetermined when the user visits the project, is added to the project, and\ncompletes tasks in the project.\n\nResources with type `task` are returned with priority placed on tasks\nthe user is following, but no guarantee on the order of those tasks.\n\nResources with type `project_template` are returned with priority\nplaced on favorited project templates.\n\nLeaving the `query` string empty or omitted will give you results, still\nfollowing the resource ordering above. This could be used to list users or\nprojects that are relevant for the requesting user's api token.\n\nThe `agent` type returns only agents, currently limited to AI Teammates, which are Asana's first-party agents. The `actor` type returns a combined set of users and agents.",
      tags: ['Typeahead'],
      operationId: 'typeaheadForWorkspace',
      responses: {
        '200': {
          description: 'Successfully retrieved objects via a typeahead search algorithm.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ data: z.array(AsanaNamedResourceSchema).exactOptional() })
                  .meta({
                    description:
                      'A generic list of objects, such as those returned by the typeahead search endpoint.',
                  }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['workspaces.typeahead:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        resource_type: z
          .enum([
            'actor',
            'agent',
            'custom_field',
            'goal',
            'project',
            'project_template',
            'portfolio',
            'tag',
            'task',
            'team',
            'user',
          ])
          .default('user'),
        type: z
          .enum(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user'])
          .default('user')
          .exactOptional(),
        query: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('name')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/users',
    describeRoute({
      summary: 'Get users in a workspace or organization',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the compact records for all users in the specified workspace or organization.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      tags: ['Users'],
      operationId: 'getUsersForWorkspace',
      responses: {
        '200': {
          description: 'Return the users in the specified workspace or org.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'email',
                'name',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'workspaces',
                'workspaces.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/users/:user_gid',
    describeRoute({
      summary: 'Get a user in a workspace or organization',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID in the specified workspace or organization.',
      tags: ['Users'],
      operationId: 'getUserForWorkspace',
      responses: {
        '200': {
          description: 'Returns the user specified.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string(), user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'email',
                'name',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'workspaces',
                'workspaces.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_gid/users/:user_gid',
    describeRoute({
      summary: 'Update a user in a workspace or organization',
      description:
        'An existing user can be updated by making a PUT request on the URL for that user in the specified workspace or organization. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.',
      tags: ['Users'],
      operationId: 'updateUserForWorkspace',
      responses: {
        '200': {
          description: 'Successfully updated the specified user.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string(), user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_fields',
                'custom_fields.date_value',
                'custom_fields.date_value.date',
                'custom_fields.date_value.date_time',
                'custom_fields.display_value',
                'custom_fields.enabled',
                'custom_fields.enum_options',
                'custom_fields.enum_options.color',
                'custom_fields.enum_options.enabled',
                'custom_fields.enum_options.name',
                'custom_fields.enum_value',
                'custom_fields.enum_value.color',
                'custom_fields.enum_value.enabled',
                'custom_fields.enum_value.name',
                'custom_fields.id_prefix',
                'custom_fields.input_restrictions',
                'custom_fields.is_formula_field',
                'custom_fields.is_lookup_field',
                'custom_fields.multi_enum_values',
                'custom_fields.multi_enum_values.color',
                'custom_fields.multi_enum_values.enabled',
                'custom_fields.multi_enum_values.name',
                'custom_fields.name',
                'custom_fields.number_value',
                'custom_fields.representation_type',
                'custom_fields.text_value',
                'custom_fields.type',
                'email',
                'name',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
                'workspaces',
                'workspaces.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: UserUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/workspace_memberships',
    describeRoute({
      summary: 'Get the workspace memberships for a workspace',
      description: 'Returns the compact workspace membership records for the workspace.',
      tags: ['Workspace memberships'],
      operationId: 'getWorkspaceMembershipsForWorkspace',
      responses: {
        '200': {
          description: "Successfully retrieved the requested workspace's memberships.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(WorkspaceMembershipCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'is_active',
                'is_admin',
                'is_guest',
                'is_view_only',
                'offset',
                'path',
                'uri',
                'user',
                'user.name',
                'user_task_list',
                'user_task_list.name',
                'user_task_list.owner',
                'user_task_list.workspace',
                'vacation_dates',
                'vacation_dates.end_on',
                'vacation_dates.start_on',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces',
    describeRoute({
      summary: 'Get multiple workspaces',
      description:
        '<b>Required scope: </b><code>workspaces:read</code>\n\nReturns the compact records for all workspaces visible to the authorized user.',
      tags: ['Workspaces'],
      operationId: 'getWorkspaces',
      responses: {
        '200': {
          description: 'Return all workspaces visible to the authorized user.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(WorkspaceCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['workspaces:read'] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['email_domains', 'is_organization', 'name', 'offset', 'path', 'uri'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid',
    describeRoute({
      summary: 'Get a workspace',
      description:
        '<b>Required scope: </b><code>workspaces:read</code>\n\nReturns the full workspace record for a single workspace.',
      tags: ['Workspaces'],
      operationId: 'getWorkspace',
      responses: {
        '200': {
          description: 'Return the full workspace record.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: WorkspaceResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['workspaces:read'] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['email_domains', 'is_organization', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_gid',
    describeRoute({
      summary: 'Update a workspace',
      description:
        'A specific, existing workspace can be updated by making a PUT request on the URL for that workspace. Only the fields provided in the data block will be updated; any unspecified fields will remain unchanged.\nCurrently the only field that can be modified for a workspace is its name.\nReturns the complete, updated workspace record.',
      tags: ['Workspaces'],
      operationId: 'updateWorkspace',
      responses: {
        '200': {
          description: 'Update for the workspace was successful.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: WorkspaceResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['email_domains', 'is_organization', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WorkspaceCompactSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/addUser',
    describeRoute({
      summary: 'Add a user to a workspace or organization',
      description:
        'Add a user to a workspace or organization.\nThe user can be referenced by their globally unique user ID or their email address. Returns the full user record for the invited user.',
      tags: ['Workspaces'],
      operationId: 'addUserForWorkspace',
      responses: {
        '200': {
          description: 'The user was added successfully to the workspace or organization.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserBaseResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'email',
                'name',
                'photo',
                'photo.image_1024x1024',
                'photo.image_128x128',
                'photo.image_21x21',
                'photo.image_27x27',
                'photo.image_36x36',
                'photo.image_60x60',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WorkspaceAddUserRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/removeUser',
    describeRoute({
      summary: 'Remove a user from a workspace or organization',
      description:
        'Remove a user from a workspace or organization.\n\nThe user making this call must be an admin in the workspace. The user can\nbe referenced by their globally unique user ID or their email address.\n\nWhen invoked using a **Service Account Token (SAT)**, this endpoint follows the same behavior as the\n[SCIM API Delete endpoint](/docs/scim).\nTo learn more about how Asana handles user deprovisioning, refer to our\n[Help Center article on deprovisioning users](https://help.asana.com/s/article/user-deprovisioning).\n\nWhen invoked using a **Personal Access Token (PAT)**, the endpoint behaves similarly, except that\nownership of the user’s resources is transferred to the **PAT owner** instead of the admin\n[specified in the Admin Console](https://help.asana.com/s/article/user-deprovisioning#gl-deprovisioning).\n\n**Note:** If you wish to retain access to a user’s private resources\n(i.e., those visible only to that user), you have to make them public manually\n(or ask the user to do so) before removal.\n\nReturns an empty data record.',
      tags: ['Workspaces'],
      operationId: 'removeUserForWorkspace',
      responses: {
        '200': {
          description: 'The user was removed successfully to the workspace or organization.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    validator('json', z.object({ data: WorkspaceRemoveUserRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/events',
    describeRoute({
      summary: 'Get workspace events',
      description:
        'Returns the full record for all events that have occurred since the sync token was created.\nThe response is a list of events and the schema of each event is as described [here](/reference/events).\nAsana limits a single sync token to 1000 events. If more than 1000 events exist for a given domain, `has_more: true` will be returned in the response, indicating that there are more events to pull.',
      tags: ['Workspaces'],
      operationId: 'getWorkspaceEvents',
      responses: {
        '200': {
          description: 'Successfully retrieved events.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    data: z.array(EventResponseSchema).exactOptional(),
                    sync: z
                      .string()
                      .meta({
                        description:
                          'A sync token to be used with the next call to the /events endpoint.',
                        examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                      })
                      .exactOptional(),
                    has_more: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether there are more events to pull.',
                        examples: [true],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The full record for all events that have occurred since the sync token was created.',
                  }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({ opt_pretty: z.stringbool().exactOptional(), sync: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
