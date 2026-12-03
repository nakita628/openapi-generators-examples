import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AgentCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('behavior_guidance'),
                Type.Literal('description'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('resource_subtype'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AiStudioRunResponseSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_at: Type.Optional(Type.String({ format: 'date-time' })),
          end_at: Type.Optional(Type.String({ format: 'date-time' })),
          division_gid: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AiStudioSeatResponseSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('revoked')])),
          division_gid: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AuditLogEventSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_at: Type.Optional(Type.String({ format: 'date-time' })),
          end_at: Type.Optional(Type.String({ format: 'date-time' })),
          event_type: Type.Optional(Type.String()),
          actor_type: Type.Optional(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('asana'),
              Type.Literal('asana_support'),
              Type.Literal('anonymous'),
              Type.Literal('external_administrator'),
            ]),
          ),
          actor_gid: Type.Optional(Type.String()),
          resource_gid: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CustomFieldResponseSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('asana_created_field'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('currency_code'),
                Type.Literal('custom_label'),
                Type.Literal('custom_label_position'),
                Type.Literal('date_value'),
                Type.Literal('date_value.date'),
                Type.Literal('date_value.date_time'),
                Type.Literal('default_access_level'),
                Type.Literal('description'),
                Type.Literal('display_value'),
                Type.Literal('enabled'),
                Type.Literal('enum_options'),
                Type.Literal('enum_options.color'),
                Type.Literal('enum_options.enabled'),
                Type.Literal('enum_options.name'),
                Type.Literal('enum_value'),
                Type.Literal('enum_value.color'),
                Type.Literal('enum_value.enabled'),
                Type.Literal('enum_value.name'),
                Type.Literal('format'),
                Type.Literal('has_notifications_enabled'),
                Type.Literal('html_text_value'),
                Type.Literal('id_prefix'),
                Type.Literal('input_restrictions'),
                Type.Literal('is_formula_field'),
                Type.Literal('is_global_to_workspace'),
                Type.Literal('is_lookup_field'),
                Type.Literal('is_value_read_only'),
                Type.Literal('multi_enum_values'),
                Type.Literal('multi_enum_values.color'),
                Type.Literal('multi_enum_values.enabled'),
                Type.Literal('multi_enum_values.name'),
                Type.Literal('name'),
                Type.Literal('number_value'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('people_value'),
                Type.Literal('people_value.name'),
                Type.Literal('precision'),
                Type.Literal('privacy_setting'),
                Type.Literal('reference_value'),
                Type.Literal('reference_value.name'),
                Type.Literal('representation_type'),
                Type.Literal('resource_subtype'),
                Type.Literal('text_value'),
                Type.Literal('type'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(ProjectCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('archived'),
                Type.Literal('color'),
                Type.Literal('completed'),
                Type.Literal('completed_at'),
                Type.Literal('completed_by'),
                Type.Literal('completed_by.name'),
                Type.Literal('created_at'),
                Type.Literal('created_from_template'),
                Type.Literal('created_from_template.name'),
                Type.Literal('current_status'),
                Type.Literal('current_status.author'),
                Type.Literal('current_status.author.name'),
                Type.Literal('current_status.color'),
                Type.Literal('current_status.created_at'),
                Type.Literal('current_status.created_by'),
                Type.Literal('current_status.created_by.name'),
                Type.Literal('current_status.html_text'),
                Type.Literal('current_status.modified_at'),
                Type.Literal('current_status.text'),
                Type.Literal('current_status.title'),
                Type.Literal('current_status_update'),
                Type.Literal('current_status_update.resource_subtype'),
                Type.Literal('current_status_update.title'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.asana_created_field'),
                Type.Literal('custom_field_settings.custom_field.created_by'),
                Type.Literal('custom_field_settings.custom_field.created_by.name'),
                Type.Literal('custom_field_settings.custom_field.currency_code'),
                Type.Literal('custom_field_settings.custom_field.custom_label'),
                Type.Literal('custom_field_settings.custom_field.custom_label_position'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.default_access_level'),
                Type.Literal('custom_field_settings.custom_field.description'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.format'),
                Type.Literal('custom_field_settings.custom_field.has_notifications_enabled'),
                Type.Literal('custom_field_settings.custom_field.html_text_value'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_global_to_workspace'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.is_value_read_only'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.people_value'),
                Type.Literal('custom_field_settings.custom_field.people_value.name'),
                Type.Literal('custom_field_settings.custom_field.precision'),
                Type.Literal('custom_field_settings.custom_field.privacy_setting'),
                Type.Literal('custom_field_settings.custom_field.reference_value'),
                Type.Literal('custom_field_settings.custom_field.reference_value.name'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.resource_subtype'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('custom_field_settings.parent'),
                Type.Literal('custom_field_settings.parent.name'),
                Type.Literal('custom_field_settings.parent.resource_subtype'),
                Type.Literal('custom_field_settings.project'),
                Type.Literal('custom_field_settings.project.name'),
                Type.Literal('custom_field_settings.project.resource_subtype'),
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('custom_type'),
                Type.Literal('custom_type.asana_created_type_identifier'),
                Type.Literal('custom_type.name'),
                Type.Literal('default_access_level'),
                Type.Literal('default_view'),
                Type.Literal('due_date'),
                Type.Literal('due_on'),
                Type.Literal('followers'),
                Type.Literal('followers.name'),
                Type.Literal('html_notes'),
                Type.Literal('icon'),
                Type.Literal('members'),
                Type.Literal('members.name'),
                Type.Literal('minimum_access_level_for_customization'),
                Type.Literal('minimum_access_level_for_sharing'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('notes'),
                Type.Literal('offset'),
                Type.Literal('owner'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('privacy_setting'),
                Type.Literal('project_brief'),
                Type.Literal('public'),
                Type.Literal('resource_subtype'),
                Type.Literal('start_on'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectResponseSchema) })),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('archived'),
                Type.Literal('color'),
                Type.Literal('completed'),
                Type.Literal('completed_at'),
                Type.Literal('completed_by'),
                Type.Literal('completed_by.name'),
                Type.Literal('created_at'),
                Type.Literal('created_from_template'),
                Type.Literal('created_from_template.name'),
                Type.Literal('current_status'),
                Type.Literal('current_status.author'),
                Type.Literal('current_status.author.name'),
                Type.Literal('current_status.color'),
                Type.Literal('current_status.created_at'),
                Type.Literal('current_status.created_by'),
                Type.Literal('current_status.created_by.name'),
                Type.Literal('current_status.html_text'),
                Type.Literal('current_status.modified_at'),
                Type.Literal('current_status.text'),
                Type.Literal('current_status.title'),
                Type.Literal('current_status_update'),
                Type.Literal('current_status_update.resource_subtype'),
                Type.Literal('current_status_update.title'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.asana_created_field'),
                Type.Literal('custom_field_settings.custom_field.created_by'),
                Type.Literal('custom_field_settings.custom_field.created_by.name'),
                Type.Literal('custom_field_settings.custom_field.currency_code'),
                Type.Literal('custom_field_settings.custom_field.custom_label'),
                Type.Literal('custom_field_settings.custom_field.custom_label_position'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.default_access_level'),
                Type.Literal('custom_field_settings.custom_field.description'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.format'),
                Type.Literal('custom_field_settings.custom_field.has_notifications_enabled'),
                Type.Literal('custom_field_settings.custom_field.html_text_value'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_global_to_workspace'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.is_value_read_only'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.people_value'),
                Type.Literal('custom_field_settings.custom_field.people_value.name'),
                Type.Literal('custom_field_settings.custom_field.precision'),
                Type.Literal('custom_field_settings.custom_field.privacy_setting'),
                Type.Literal('custom_field_settings.custom_field.reference_value'),
                Type.Literal('custom_field_settings.custom_field.reference_value.name'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.resource_subtype'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('custom_field_settings.parent'),
                Type.Literal('custom_field_settings.parent.name'),
                Type.Literal('custom_field_settings.parent.resource_subtype'),
                Type.Literal('custom_field_settings.project'),
                Type.Literal('custom_field_settings.project.name'),
                Type.Literal('custom_field_settings.project.resource_subtype'),
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('custom_type'),
                Type.Literal('custom_type.asana_created_type_identifier'),
                Type.Literal('custom_type.name'),
                Type.Literal('default_access_level'),
                Type.Literal('default_view'),
                Type.Literal('due_date'),
                Type.Literal('due_on'),
                Type.Literal('followers'),
                Type.Literal('followers.name'),
                Type.Literal('html_notes'),
                Type.Literal('icon'),
                Type.Literal('members'),
                Type.Literal('members.name'),
                Type.Literal('minimum_access_level_for_customization'),
                Type.Literal('minimum_access_level_for_sharing'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('notes'),
                Type.Literal('owner'),
                Type.Literal('permalink_url'),
                Type.Literal('privacy_setting'),
                Type.Literal('project_brief'),
                Type.Literal('public'),
                Type.Literal('resource_subtype'),
                Type.Literal('start_on'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectRequestSchema) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(ProjectCompactSchema)) }),
                ),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          text: Type.Optional(Type.String()),
          sort_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('due_date'),
                Type.Literal('created_at'),
                Type.Literal('completed_at'),
                Type.Literal('modified_at'),
                Type.Literal('relevance'),
              ],
              { default: 'modified_at' },
            ),
          ),
          sort_ascending: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          completed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'teams.any': Type.Optional(Type.String()),
          'owner.any': Type.Optional(Type.String()),
          'members.any': Type.Optional(Type.String()),
          'members.not': Type.Optional(Type.String()),
          'portfolios.any': Type.Optional(Type.String()),
          completed_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'completed_on.before': Type.Optional(Type.String({ format: 'date' })),
          'completed_on.after': Type.Optional(Type.String({ format: 'date' })),
          'completed_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'completed_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          created_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'created_on.before': Type.Optional(Type.String({ format: 'date' })),
          'created_on.after': Type.Optional(Type.String({ format: 'date' })),
          'created_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'created_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          due_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'due_on.before': Type.Optional(Type.String({ format: 'date' })),
          'due_on.after': Type.Optional(Type.String({ format: 'date' })),
          'due_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'due_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          start_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'start_on.before': Type.Optional(Type.String({ format: 'date' })),
          'start_on.after': Type.Optional(Type.String({ format: 'date' })),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('archived'),
                Type.Literal('color'),
                Type.Literal('completed'),
                Type.Literal('completed_at'),
                Type.Literal('completed_by'),
                Type.Literal('completed_by.name'),
                Type.Literal('created_at'),
                Type.Literal('created_from_template'),
                Type.Literal('created_from_template.name'),
                Type.Literal('current_status'),
                Type.Literal('current_status.author'),
                Type.Literal('current_status.author.name'),
                Type.Literal('current_status.color'),
                Type.Literal('current_status.created_at'),
                Type.Literal('current_status.created_by'),
                Type.Literal('current_status.created_by.name'),
                Type.Literal('current_status.html_text'),
                Type.Literal('current_status.modified_at'),
                Type.Literal('current_status.text'),
                Type.Literal('current_status.title'),
                Type.Literal('current_status_update'),
                Type.Literal('current_status_update.resource_subtype'),
                Type.Literal('current_status_update.title'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.asana_created_field'),
                Type.Literal('custom_field_settings.custom_field.created_by'),
                Type.Literal('custom_field_settings.custom_field.created_by.name'),
                Type.Literal('custom_field_settings.custom_field.currency_code'),
                Type.Literal('custom_field_settings.custom_field.custom_label'),
                Type.Literal('custom_field_settings.custom_field.custom_label_position'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.default_access_level'),
                Type.Literal('custom_field_settings.custom_field.description'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.format'),
                Type.Literal('custom_field_settings.custom_field.has_notifications_enabled'),
                Type.Literal('custom_field_settings.custom_field.html_text_value'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_global_to_workspace'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.is_value_read_only'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.people_value'),
                Type.Literal('custom_field_settings.custom_field.people_value.name'),
                Type.Literal('custom_field_settings.custom_field.precision'),
                Type.Literal('custom_field_settings.custom_field.privacy_setting'),
                Type.Literal('custom_field_settings.custom_field.reference_value'),
                Type.Literal('custom_field_settings.custom_field.reference_value.name'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.resource_subtype'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('custom_field_settings.parent'),
                Type.Literal('custom_field_settings.parent.name'),
                Type.Literal('custom_field_settings.parent.resource_subtype'),
                Type.Literal('custom_field_settings.project'),
                Type.Literal('custom_field_settings.project.name'),
                Type.Literal('custom_field_settings.project.resource_subtype'),
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('custom_type'),
                Type.Literal('custom_type.asana_created_type_identifier'),
                Type.Literal('custom_type.name'),
                Type.Literal('default_access_level'),
                Type.Literal('default_view'),
                Type.Literal('due_date'),
                Type.Literal('due_on'),
                Type.Literal('followers'),
                Type.Literal('followers.name'),
                Type.Literal('html_notes'),
                Type.Literal('icon'),
                Type.Literal('members'),
                Type.Literal('members.name'),
                Type.Literal('minimum_access_level_for_customization'),
                Type.Literal('minimum_access_level_for_sharing'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('notes'),
                Type.Literal('owner'),
                Type.Literal('permalink_url'),
                Type.Literal('privacy_setting'),
                Type.Literal('project_brief'),
                Type.Literal('public'),
                Type.Literal('resource_subtype'),
                Type.Literal('start_on'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(RecordItemCompactSchema)) }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          text: Type.Optional(Type.String()),
          'teams.any': Type.Optional(Type.String()),
          'followers.any': Type.Optional(Type.String()),
          'followers.not': Type.Optional(Type.String()),
          'tables.any': Type.Optional(Type.String()),
          'tables.not': Type.Optional(Type.String()),
          'tables.all': Type.Optional(Type.String()),
          'created_on.before': Type.Optional(Type.String({ format: 'date' })),
          'created_on.after': Type.Optional(Type.String({ format: 'date' })),
          created_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'created_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'created_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          sort_by: Type.Optional(
            Type.Union([Type.Literal('created_at'), Type.Literal('modified_at')], {
              default: 'modified_at',
            }),
          ),
          sort_ascending: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('comment_count'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.asana_created_field'),
                Type.Literal('custom_fields.created_by'),
                Type.Literal('custom_fields.created_by.name'),
                Type.Literal('custom_fields.currency_code'),
                Type.Literal('custom_fields.custom_label'),
                Type.Literal('custom_fields.custom_label_position'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.default_access_level'),
                Type.Literal('custom_fields.description'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.format'),
                Type.Literal('custom_fields.has_notifications_enabled'),
                Type.Literal('custom_fields.html_text_value'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_global_to_workspace'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.is_value_read_only'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.people_value'),
                Type.Literal('custom_fields.people_value.name'),
                Type.Literal('custom_fields.precision'),
                Type.Literal('custom_fields.privacy_setting'),
                Type.Literal('custom_fields.reference_value'),
                Type.Literal('custom_fields.reference_value.name'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.resource_subtype'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('default_access_level'),
                Type.Literal('deleted_at'),
                Type.Literal('is_in_archived_table'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permalink_url'),
                Type.Literal('table'),
                Type.Literal('table.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TableCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('default_access_level'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TagCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('color'),
                Type.Literal('created_at'),
                Type.Literal('followers'),
                Type.Literal('followers.name'),
                Type.Literal('name'),
                Type.Literal('notes'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TagResponseSchema) })),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('color'),
                Type.Literal('created_at'),
                Type.Literal('followers'),
                Type.Literal('followers.name'),
                Type.Literal('name'),
                Type.Literal('notes'),
                Type.Literal('permalink_url'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(TagCreateTagForWorkspaceRequestSchema) }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TaskResponseSchema) })),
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
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace_gid: Type.String(), custom_id: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(TaskCompactSchema)) }),
                ),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          text: Type.Optional(Type.String()),
          resource_subtype: Type.Optional(
            Type.Union(
              [
                Type.Literal('default_task'),
                Type.Literal('milestone'),
                Type.Literal('approval'),
                Type.Literal('custom'),
              ],
              { default: 'milestone' },
            ),
          ),
          'assignee.any': Type.Optional(Type.String()),
          'assignee.not': Type.Optional(Type.String()),
          'portfolios.any': Type.Optional(Type.String()),
          'projects.any': Type.Optional(Type.String()),
          'projects.not': Type.Optional(Type.String()),
          'projects.all': Type.Optional(Type.String()),
          'sections.any': Type.Optional(Type.String()),
          'sections.not': Type.Optional(Type.String()),
          'sections.all': Type.Optional(Type.String()),
          'tags.any': Type.Optional(Type.String()),
          'tags.not': Type.Optional(Type.String()),
          'tags.all': Type.Optional(Type.String()),
          'teams.any': Type.Optional(Type.String()),
          'followers.any': Type.Optional(Type.String()),
          'followers.not': Type.Optional(Type.String()),
          'created_by.any': Type.Optional(Type.String()),
          'created_by.not': Type.Optional(Type.String()),
          'assigned_by.any': Type.Optional(Type.String()),
          'assigned_by.not': Type.Optional(Type.String()),
          'liked_by.not': Type.Optional(Type.String()),
          'commented_on_by.not': Type.Optional(Type.String()),
          'due_on.before': Type.Optional(Type.String({ format: 'date' })),
          'due_on.after': Type.Optional(Type.String({ format: 'date' })),
          due_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'due_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'due_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          'start_on.before': Type.Optional(Type.String({ format: 'date' })),
          'start_on.after': Type.Optional(Type.String({ format: 'date' })),
          start_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'created_on.before': Type.Optional(Type.String({ format: 'date' })),
          'created_on.after': Type.Optional(Type.String({ format: 'date' })),
          created_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'created_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'created_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          'completed_on.before': Type.Optional(Type.String({ format: 'date' })),
          'completed_on.after': Type.Optional(Type.String({ format: 'date' })),
          completed_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'completed_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'completed_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          'modified_on.before': Type.Optional(Type.String({ format: 'date' })),
          'modified_on.after': Type.Optional(Type.String({ format: 'date' })),
          modified_on: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
          'modified_at.before': Type.Optional(Type.String({ format: 'date-time' })),
          'modified_at.after': Type.Optional(Type.String({ format: 'date-time' })),
          is_blocking: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_blocked: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_attachment: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          completed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_subtask: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('due_date'),
                Type.Literal('created_at'),
                Type.Literal('completed_at'),
                Type.Literal('likes'),
                Type.Literal('modified_at'),
                Type.Literal('relevance'),
              ],
              { default: 'modified_at' },
            ),
          ),
          sort_ascending: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('actual_time_minutes'),
                Type.Literal('approval_status'),
                Type.Literal('assigned_by'),
                Type.Literal('assigned_by.name'),
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('assignee_section'),
                Type.Literal('assignee_section.name'),
                Type.Literal('assignee_status'),
                Type.Literal('completed'),
                Type.Literal('completed_at'),
                Type.Literal('completed_by'),
                Type.Literal('completed_by.name'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.asana_created_field'),
                Type.Literal('custom_fields.created_by'),
                Type.Literal('custom_fields.created_by.name'),
                Type.Literal('custom_fields.currency_code'),
                Type.Literal('custom_fields.custom_label'),
                Type.Literal('custom_fields.custom_label_position'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.default_access_level'),
                Type.Literal('custom_fields.description'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.format'),
                Type.Literal('custom_fields.has_notifications_enabled'),
                Type.Literal('custom_fields.html_text_value'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_global_to_workspace'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.is_value_read_only'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.people_value'),
                Type.Literal('custom_fields.people_value.name'),
                Type.Literal('custom_fields.precision'),
                Type.Literal('custom_fields.privacy_setting'),
                Type.Literal('custom_fields.reference_value'),
                Type.Literal('custom_fields.reference_value.name'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.resource_subtype'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('custom_type'),
                Type.Literal('custom_type.asana_created_type_identifier'),
                Type.Literal('custom_type.name'),
                Type.Literal('custom_type_status_option'),
                Type.Literal('custom_type_status_option.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('due_at'),
                Type.Literal('due_on'),
                Type.Literal('effective_memberships'),
                Type.Literal('external'),
                Type.Literal('external.data'),
                Type.Literal('followers'),
                Type.Literal('followers.name'),
                Type.Literal('has_subtasks_date_mismatch'),
                Type.Literal('hearted'),
                Type.Literal('hearts'),
                Type.Literal('hearts.user'),
                Type.Literal('hearts.user.name'),
                Type.Literal('html_notes'),
                Type.Literal('is_rendered_as_separator'),
                Type.Literal('liked'),
                Type.Literal('likes'),
                Type.Literal('likes.user'),
                Type.Literal('likes.user.name'),
                Type.Literal('memberships'),
                Type.Literal('memberships.project'),
                Type.Literal('memberships.project.name'),
                Type.Literal('memberships.project.resource_subtype'),
                Type.Literal('memberships.section'),
                Type.Literal('memberships.section.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('notes'),
                Type.Literal('num_hearts'),
                Type.Literal('num_likes'),
                Type.Literal('num_subtasks'),
                Type.Literal('parent'),
                Type.Literal('parent.created_by'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('permalink_url'),
                Type.Literal('projects'),
                Type.Literal('projects.name'),
                Type.Literal('projects.resource_subtype'),
                Type.Literal('resource_subtype'),
                Type.Literal('start_at'),
                Type.Literal('start_on'),
                Type.Literal('tags'),
                Type.Literal('tags.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TeamCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_field_settings'),
                Type.Literal('custom_field_settings.custom_field'),
                Type.Literal('custom_field_settings.custom_field.asana_created_field'),
                Type.Literal('custom_field_settings.custom_field.created_by'),
                Type.Literal('custom_field_settings.custom_field.created_by.name'),
                Type.Literal('custom_field_settings.custom_field.currency_code'),
                Type.Literal('custom_field_settings.custom_field.custom_label'),
                Type.Literal('custom_field_settings.custom_field.custom_label_position'),
                Type.Literal('custom_field_settings.custom_field.date_value'),
                Type.Literal('custom_field_settings.custom_field.date_value.date'),
                Type.Literal('custom_field_settings.custom_field.date_value.date_time'),
                Type.Literal('custom_field_settings.custom_field.default_access_level'),
                Type.Literal('custom_field_settings.custom_field.description'),
                Type.Literal('custom_field_settings.custom_field.display_value'),
                Type.Literal('custom_field_settings.custom_field.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options'),
                Type.Literal('custom_field_settings.custom_field.enum_options.color'),
                Type.Literal('custom_field_settings.custom_field.enum_options.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_options.name'),
                Type.Literal('custom_field_settings.custom_field.enum_value'),
                Type.Literal('custom_field_settings.custom_field.enum_value.color'),
                Type.Literal('custom_field_settings.custom_field.enum_value.enabled'),
                Type.Literal('custom_field_settings.custom_field.enum_value.name'),
                Type.Literal('custom_field_settings.custom_field.format'),
                Type.Literal('custom_field_settings.custom_field.has_notifications_enabled'),
                Type.Literal('custom_field_settings.custom_field.html_text_value'),
                Type.Literal('custom_field_settings.custom_field.id_prefix'),
                Type.Literal('custom_field_settings.custom_field.input_restrictions'),
                Type.Literal('custom_field_settings.custom_field.is_formula_field'),
                Type.Literal('custom_field_settings.custom_field.is_global_to_workspace'),
                Type.Literal('custom_field_settings.custom_field.is_lookup_field'),
                Type.Literal('custom_field_settings.custom_field.is_value_read_only'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.color'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field_settings.custom_field.multi_enum_values.name'),
                Type.Literal('custom_field_settings.custom_field.name'),
                Type.Literal('custom_field_settings.custom_field.number_value'),
                Type.Literal('custom_field_settings.custom_field.people_value'),
                Type.Literal('custom_field_settings.custom_field.people_value.name'),
                Type.Literal('custom_field_settings.custom_field.precision'),
                Type.Literal('custom_field_settings.custom_field.privacy_setting'),
                Type.Literal('custom_field_settings.custom_field.reference_value'),
                Type.Literal('custom_field_settings.custom_field.reference_value.name'),
                Type.Literal('custom_field_settings.custom_field.representation_type'),
                Type.Literal('custom_field_settings.custom_field.resource_subtype'),
                Type.Literal('custom_field_settings.custom_field.text_value'),
                Type.Literal('custom_field_settings.custom_field.type'),
                Type.Literal('custom_field_settings.is_important'),
                Type.Literal('custom_field_settings.parent'),
                Type.Literal('custom_field_settings.parent.name'),
                Type.Literal('custom_field_settings.parent.resource_subtype'),
                Type.Literal('custom_field_settings.project'),
                Type.Literal('custom_field_settings.project.name'),
                Type.Literal('custom_field_settings.project.resource_subtype'),
                Type.Literal('description'),
                Type.Literal('edit_team_name_or_description_access_level'),
                Type.Literal('edit_team_visibility_or_trash_team_access_level'),
                Type.Literal('endorsed'),
                Type.Literal('guest_invite_management_access_level'),
                Type.Literal('html_description'),
                Type.Literal('join_request_management_access_level'),
                Type.Literal('member_invite_management_access_level'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('organization'),
                Type.Literal('organization.name'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('team_content_management_access_level'),
                Type.Literal('team_member_removal_access_level'),
                Type.Literal('uri'),
                Type.Literal('visibility'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    { data: Type.Optional(Type.Array(AsanaNamedResourceSchema)) },
                    {
                      description:
                        'A generic list of objects, such as those returned by the typeahead search endpoint.',
                    },
                  ),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          resource_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('actor'),
                Type.Literal('agent'),
                Type.Literal('custom_field'),
                Type.Literal('goal'),
                Type.Literal('project'),
                Type.Literal('project_template'),
                Type.Literal('portfolio'),
                Type.Literal('tag'),
                Type.Literal('task'),
                Type.Literal('team'),
                Type.Literal('user'),
              ],
              { default: 'user' },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('custom_field'),
                Type.Literal('portfolio'),
                Type.Literal('project'),
                Type.Literal('tag'),
                Type.Literal('task'),
                Type.Literal('user'),
              ],
              { default: 'user' },
            ),
          ),
          query: Type.Optional(Type.String()),
          count: Type.Optional(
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
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(Type.Array(Type.Literal('name'))),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(UserCompactSchema)) }),
                ),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('workspaces'),
                Type.Literal('workspaces.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserResponseSchema) })),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace_gid: Type.String(), user_gid: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('workspaces'),
                Type.Literal('workspaces.name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserResponseSchema) })),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace_gid: Type.String(), user_gid: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('custom_fields'),
                Type.Literal('custom_fields.date_value'),
                Type.Literal('custom_fields.date_value.date'),
                Type.Literal('custom_fields.date_value.date_time'),
                Type.Literal('custom_fields.display_value'),
                Type.Literal('custom_fields.enabled'),
                Type.Literal('custom_fields.enum_options'),
                Type.Literal('custom_fields.enum_options.color'),
                Type.Literal('custom_fields.enum_options.enabled'),
                Type.Literal('custom_fields.enum_options.name'),
                Type.Literal('custom_fields.enum_value'),
                Type.Literal('custom_fields.enum_value.color'),
                Type.Literal('custom_fields.enum_value.enabled'),
                Type.Literal('custom_fields.enum_value.name'),
                Type.Literal('custom_fields.id_prefix'),
                Type.Literal('custom_fields.input_restrictions'),
                Type.Literal('custom_fields.is_formula_field'),
                Type.Literal('custom_fields.is_lookup_field'),
                Type.Literal('custom_fields.multi_enum_values'),
                Type.Literal('custom_fields.multi_enum_values.color'),
                Type.Literal('custom_fields.multi_enum_values.enabled'),
                Type.Literal('custom_fields.multi_enum_values.name'),
                Type.Literal('custom_fields.name'),
                Type.Literal('custom_fields.number_value'),
                Type.Literal('custom_fields.representation_type'),
                Type.Literal('custom_fields.text_value'),
                Type.Literal('custom_fields.type'),
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
                Type.Literal('workspaces'),
                Type.Literal('workspaces.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(UserUpdateRequestSchema) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(WorkspaceMembershipCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          user: Type.Optional(Type.String()),
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('is_active'),
                Type.Literal('is_admin'),
                Type.Literal('is_guest'),
                Type.Literal('is_view_only'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
                Type.Literal('user'),
                Type.Literal('user.name'),
                Type.Literal('user_task_list'),
                Type.Literal('user_task_list.name'),
                Type.Literal('user_task_list.owner'),
                Type.Literal('user_task_list.workspace'),
                Type.Literal('vacation_dates'),
                Type.Literal('vacation_dates.end_on'),
                Type.Literal('vacation_dates.start_on'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(WorkspaceCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('email_domains'),
                Type.Literal('is_organization'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(WorkspaceResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('email_domains'),
                Type.Literal('is_organization'),
                Type.Literal('name'),
              ]),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(WorkspaceResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('email_domains'),
                Type.Literal('is_organization'),
                Type.Literal('name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(WorkspaceCompactSchema) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(UserBaseResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('email'),
                Type.Literal('name'),
                Type.Literal('photo'),
                Type.Literal('photo.image_1024x1024'),
                Type.Literal('photo.image_128x128'),
                Type.Literal('photo.image_21x21'),
                Type.Literal('photo.image_27x27'),
                Type.Literal('photo.image_36x36'),
                Type.Literal('photo.image_60x60'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(WorkspaceAddUserRequestSchema) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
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
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(WorkspaceRemoveUserRequestSchema) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Optional(Type.Array(EventResponseSchema)),
                      sync: Type.Optional(
                        Type.String({
                          description:
                            'A sync token to be used with the next call to the /events endpoint.',
                          examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                        }),
                      ),
                      has_more: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether there are more events to pull.',
                          examples: [true],
                        }),
                      ),
                    },
                    {
                      description:
                        'The full record for all events that have occurred since the sync token was created.',
                    },
                  ),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sync: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
