import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectPortfolioSettingCompactSchema,
  ProjectRequestSchema,
  ProjectUpdateRequestSchema,
  ProjectResponseSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusCompactSchema,
  ProjectStatusRequestSchema,
  ProjectStatusResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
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

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_gid/custom_field_settings',
    describeRoute({
      summary: "Get a project's custom fields",
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      tags: ['Custom field settings'],
      operationId: 'getCustomFieldSettingsForProject',
      responses: {
        '200': {
          description: 'Successfully retrieved custom field settings objects for a project.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CustomFieldSettingResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('custom_field'),
                Type.Literal('custom_field.asana_created_field'),
                Type.Literal('custom_field.created_by'),
                Type.Literal('custom_field.created_by.name'),
                Type.Literal('custom_field.currency_code'),
                Type.Literal('custom_field.custom_label'),
                Type.Literal('custom_field.custom_label_position'),
                Type.Literal('custom_field.date_value'),
                Type.Literal('custom_field.date_value.date'),
                Type.Literal('custom_field.date_value.date_time'),
                Type.Literal('custom_field.default_access_level'),
                Type.Literal('custom_field.description'),
                Type.Literal('custom_field.display_value'),
                Type.Literal('custom_field.enabled'),
                Type.Literal('custom_field.enum_options'),
                Type.Literal('custom_field.enum_options.color'),
                Type.Literal('custom_field.enum_options.enabled'),
                Type.Literal('custom_field.enum_options.name'),
                Type.Literal('custom_field.enum_value'),
                Type.Literal('custom_field.enum_value.color'),
                Type.Literal('custom_field.enum_value.enabled'),
                Type.Literal('custom_field.enum_value.name'),
                Type.Literal('custom_field.format'),
                Type.Literal('custom_field.has_notifications_enabled'),
                Type.Literal('custom_field.html_text_value'),
                Type.Literal('custom_field.id_prefix'),
                Type.Literal('custom_field.input_restrictions'),
                Type.Literal('custom_field.is_formula_field'),
                Type.Literal('custom_field.is_global_to_workspace'),
                Type.Literal('custom_field.is_lookup_field'),
                Type.Literal('custom_field.is_value_read_only'),
                Type.Literal('custom_field.multi_enum_values'),
                Type.Literal('custom_field.multi_enum_values.color'),
                Type.Literal('custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field.multi_enum_values.name'),
                Type.Literal('custom_field.name'),
                Type.Literal('custom_field.number_value'),
                Type.Literal('custom_field.people_value'),
                Type.Literal('custom_field.people_value.name'),
                Type.Literal('custom_field.precision'),
                Type.Literal('custom_field.privacy_setting'),
                Type.Literal('custom_field.reference_value'),
                Type.Literal('custom_field.reference_value.name'),
                Type.Literal('custom_field.representation_type'),
                Type.Literal('custom_field.resource_subtype'),
                Type.Literal('custom_field.text_value'),
                Type.Literal('custom_field.type'),
                Type.Literal('is_important'),
                Type.Literal('offset'),
                Type.Literal('parent'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('path'),
                Type.Literal('project'),
                Type.Literal('project.name'),
                Type.Literal('project.resource_subtype'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/project_briefs',
    describeRoute({
      summary: 'Create a project brief',
      description:
        'Creates a new project brief.\n\nReturns the full record of the newly created project brief.',
      tags: ['Project briefs'],
      operationId: 'createProjectBrief',
      responses: {
        '201': {
          description: 'Successfully created a new project brief.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(ProjectBriefResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('html_text'),
                Type.Literal('permalink_url'),
                Type.Literal('project'),
                Type.Literal('project.name'),
                Type.Literal('project.resource_subtype'),
                Type.Literal('text'),
                Type.Literal('title'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectBriefRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/project_memberships',
    describeRoute({
      summary: 'Get memberships from a project',
      description: 'Returns the compact project membership records for the project.',
      tags: ['Project memberships'],
      operationId: 'getProjectMembershipsForProject',
      responses: {
        '200': {
          description: "Successfully retrieved the requested project's memberships.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(ProjectMembershipCompactSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('access_level'),
                Type.Literal('member'),
                Type.Literal('member.name'),
                Type.Literal('offset'),
                Type.Literal('parent'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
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
    '/projects/:project_gid/project_portfolio_settings',
    describeRoute({
      summary: 'Get project portfolio settings for a project',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given project.',
      tags: ['Project portfolio settings'],
      operationId: 'getProjectPortfolioSettingsForProject',
      responses: {
        '200': {
          description: "Successfully retrieved the requested project's project portfolio settings.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(ProjectPortfolioSettingCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('is_access_control_inherited'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('portfolio'),
                Type.Literal('project'),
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
    '/projects/:project_gid/project_statuses',
    describeRoute({
      summary: 'Get statuses from a project',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nReturns the compact project status update records for all updates on the project.',
      tags: ['Project statuses'],
      operationId: 'getProjectStatusesForProject',
      responses: {
        '200': {
          description: "Successfully retrieved the specified project's status updates.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(ProjectStatusCompactSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('author'),
                Type.Literal('author.name'),
                Type.Literal('color'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('html_text'),
                Type.Literal('modified_at'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('text'),
                Type.Literal('title'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/project_statuses',
    describeRoute({
      summary: 'Create a project status',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nCreates a new status update on the project.\n\nReturns the full record of the newly created project status update.',
      tags: ['Project statuses'],
      operationId: 'createProjectStatusForProject',
      responses: {
        '201': {
          description: 'Successfully created a new story.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(ProjectStatusResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('author'),
                Type.Literal('author.name'),
                Type.Literal('color'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('html_text'),
                Type.Literal('modified_at'),
                Type.Literal('text'),
                Type.Literal('title'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectStatusRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    describeRoute({
      summary: 'Get multiple projects',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*\n**The `team` filter is deprecated.** Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` to find projects shared with a team.',
      tags: ['Projects'],
      operationId: 'getProjects',
      responses: {
        '200': {
          description: 'Successfully retrieved projects.',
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
          workspace: Type.Optional(Type.String()),
          team: Type.Optional(Type.String()),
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
          custom_type: Type.Optional(Type.String()),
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
    '/projects',
    describeRoute({
      summary: 'Create a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreate a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.\n\n**Deprecation notice:** The `team` parameter and the `private_to_team`\nvalue for `privacy_setting` are deprecated. When either is included in\nthe request, the `Asana-Change` response header will indicate an affected\ndeprecation. Clients should switch to using `POST /memberships` with\n`{ parent: project, member: team }` to share a project with a team after\ncreation.',
      tags: ['Projects'],
      operationId: 'createProject',
      responses: {
        '201': {
          description: 'Successfully retrieved projects.',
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
    '/projects/:project_gid',
    describeRoute({
      summary: 'Get a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete project record for a single project.',
      tags: ['Projects'],
      operationId: 'getProject',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested project.',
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:project_gid',
    describeRoute({
      summary: 'Update a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.\n\n**Deprecation notice:** Updating the `team` field is deprecated. When this\nfield is included in the request, the `Asana-Change` response header will\nindicate an affected deprecation. Clients should switch to using\n`POST /memberships` with `{ parent: project, member: team }` to share a\nproject with a team.',
      tags: ['Projects'],
      operationId: 'updateProject',
      responses: {
        '200': {
          description: 'Successfully updated the project.',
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectUpdateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_gid',
    describeRoute({
      summary: 'Delete a project',
      description:
        '<b>Required scope: </b><code>projects:delete</code>\n\nA specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
      tags: ['Projects'],
      operationId: 'deleteProject',
      responses: {
        '200': {
          description: 'Successfully deleted the specified project.',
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:delete'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/duplicate',
    describeRoute({
      summary: 'Duplicate a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
      tags: ['Projects'],
      operationId: 'duplicateProject',
      responses: {
        '201': {
          description: 'Successfully created the job to handle duplication.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(JobCompactSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('dates_rollup_progress'),
                Type.Literal('dates_rollup_progress.total_tasks'),
                Type.Literal('dates_rollup_progress.updated_tasks'),
                Type.Literal('new_graph_export'),
                Type.Literal('new_graph_export.completed_at'),
                Type.Literal('new_graph_export.created_at'),
                Type.Literal('new_graph_export.download_url'),
                Type.Literal('new_portfolio'),
                Type.Literal('new_portfolio.name'),
                Type.Literal('new_portfolio.resource_subtype'),
                Type.Literal('new_project'),
                Type.Literal('new_project.name'),
                Type.Literal('new_project.resource_subtype'),
                Type.Literal('new_project_template'),
                Type.Literal('new_project_template.name'),
                Type.Literal('new_resource_export'),
                Type.Literal('new_resource_export.completed_at'),
                Type.Literal('new_resource_export.created_at'),
                Type.Literal('new_resource_export.download_url'),
                Type.Literal('new_task'),
                Type.Literal('new_task.created_by'),
                Type.Literal('new_task.name'),
                Type.Literal('new_task.resource_subtype'),
                Type.Literal('resource_subtype'),
                Type.Literal('status'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectDuplicateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addCustomFieldSetting',
    describeRoute({
      summary: 'Add a custom field to a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCustom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
      tags: ['Projects'],
      operationId: 'addCustomFieldSettingForProject',
      responses: {
        '200': {
          description: 'Successfully added the custom field to the project.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CustomFieldSettingResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('custom_field'),
                Type.Literal('custom_field.asana_created_field'),
                Type.Literal('custom_field.created_by'),
                Type.Literal('custom_field.created_by.name'),
                Type.Literal('custom_field.currency_code'),
                Type.Literal('custom_field.custom_label'),
                Type.Literal('custom_field.custom_label_position'),
                Type.Literal('custom_field.date_value'),
                Type.Literal('custom_field.date_value.date'),
                Type.Literal('custom_field.date_value.date_time'),
                Type.Literal('custom_field.default_access_level'),
                Type.Literal('custom_field.description'),
                Type.Literal('custom_field.display_value'),
                Type.Literal('custom_field.enabled'),
                Type.Literal('custom_field.enum_options'),
                Type.Literal('custom_field.enum_options.color'),
                Type.Literal('custom_field.enum_options.enabled'),
                Type.Literal('custom_field.enum_options.name'),
                Type.Literal('custom_field.enum_value'),
                Type.Literal('custom_field.enum_value.color'),
                Type.Literal('custom_field.enum_value.enabled'),
                Type.Literal('custom_field.enum_value.name'),
                Type.Literal('custom_field.format'),
                Type.Literal('custom_field.has_notifications_enabled'),
                Type.Literal('custom_field.html_text_value'),
                Type.Literal('custom_field.id_prefix'),
                Type.Literal('custom_field.input_restrictions'),
                Type.Literal('custom_field.is_formula_field'),
                Type.Literal('custom_field.is_global_to_workspace'),
                Type.Literal('custom_field.is_lookup_field'),
                Type.Literal('custom_field.is_value_read_only'),
                Type.Literal('custom_field.multi_enum_values'),
                Type.Literal('custom_field.multi_enum_values.color'),
                Type.Literal('custom_field.multi_enum_values.enabled'),
                Type.Literal('custom_field.multi_enum_values.name'),
                Type.Literal('custom_field.name'),
                Type.Literal('custom_field.number_value'),
                Type.Literal('custom_field.people_value'),
                Type.Literal('custom_field.people_value.name'),
                Type.Literal('custom_field.precision'),
                Type.Literal('custom_field.privacy_setting'),
                Type.Literal('custom_field.reference_value'),
                Type.Literal('custom_field.reference_value.name'),
                Type.Literal('custom_field.representation_type'),
                Type.Literal('custom_field.resource_subtype'),
                Type.Literal('custom_field.text_value'),
                Type.Literal('custom_field.type'),
                Type.Literal('is_important'),
                Type.Literal('parent'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('project'),
                Type.Literal('project.name'),
                Type.Literal('project.resource_subtype'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(AddCustomFieldSettingRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeCustomFieldSetting',
    describeRoute({
      summary: 'Remove a custom field from a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nRemoves a custom field setting from a project.',
      tags: ['Projects'],
      operationId: 'removeCustomFieldSettingForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
      responses: {
        '200': {
          description: 'Successfully removed the custom field from the project.',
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
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(RemoveCustomFieldSettingRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/task_counts',
    describeRoute({
      summary: 'Get task count of a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nGet an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/inputoutput-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/rate-limits) and each field counts especially high against our [cost limits](/docs/rate-limits#cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
      tags: ['Projects'],
      operationId: 'getTaskCountsForProject',
      responses: {
        '200': {
          description: "Successfully retrieved the requested project's task counts.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TaskCountResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('num_completed_milestones'),
                Type.Literal('num_completed_tasks'),
                Type.Literal('num_incomplete_milestones'),
                Type.Literal('num_incomplete_tasks'),
                Type.Literal('num_milestones'),
                Type.Literal('num_tasks'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addMembers',
    describeRoute({
      summary: 'Add users to a project',
      description:
        'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifications" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
      tags: ['Projects'],
      operationId: 'addMembersForProject',
      responses: {
        '200': {
          description: 'Successfully added members to the project.',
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(AddMembersRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeMembers',
    describeRoute({
      summary: 'Remove users from a project',
      description:
        'Removes the specified list of users from members of the project.\nReturns the updated project record.',
      tags: ['Projects'],
      operationId: 'removeMembersForProject',
      responses: {
        '200': {
          description: 'Successfully removed the members from the project.',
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(RemoveMembersRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addFollowers',
    describeRoute({
      summary: 'Add followers to a project',
      description:
        'Adds the specified list of users as followers to the project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project. Therefore, if the users are not already members of the project, they will also become members as a result of this operation.\nReturns the updated project record.',
      tags: ['Projects'],
      operationId: 'addFollowersForProject',
      responses: {
        '200': {
          description: 'Successfully added followers to the project.',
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(AddFollowersRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeFollowers',
    describeRoute({
      summary: 'Remove followers from a project',
      description:
        'Removes the specified list of users from following the project, this will not affect project membership status.\nReturns the updated project record.',
      tags: ['Projects'],
      operationId: 'removeFollowersForProject',
      responses: {
        '200': {
          description: 'Successfully removed followers from the project.',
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(RemoveFollowersRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/saveAsTemplate',
    describeRoute({
      summary: 'Create a project template from a project',
      description:
        'Creates and returns a job that will asynchronously handle the project template creation.',
      tags: ['Projects'],
      operationId: 'projectSaveAsTemplate',
      responses: {
        '201': {
          description: 'Successfully created the job to handle project template creation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(JobCompactSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('dates_rollup_progress'),
                Type.Literal('dates_rollup_progress.total_tasks'),
                Type.Literal('dates_rollup_progress.updated_tasks'),
                Type.Literal('new_graph_export'),
                Type.Literal('new_graph_export.completed_at'),
                Type.Literal('new_graph_export.created_at'),
                Type.Literal('new_graph_export.download_url'),
                Type.Literal('new_portfolio'),
                Type.Literal('new_portfolio.name'),
                Type.Literal('new_portfolio.resource_subtype'),
                Type.Literal('new_project'),
                Type.Literal('new_project.name'),
                Type.Literal('new_project.resource_subtype'),
                Type.Literal('new_project_template'),
                Type.Literal('new_project_template.name'),
                Type.Literal('new_resource_export'),
                Type.Literal('new_resource_export.completed_at'),
                Type.Literal('new_resource_export.created_at'),
                Type.Literal('new_resource_export.download_url'),
                Type.Literal('new_task'),
                Type.Literal('new_task.created_by'),
                Type.Literal('new_task.name'),
                Type.Literal('new_task.resource_subtype'),
                Type.Literal('resource_subtype'),
                Type.Literal('status'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectSaveAsTemplateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/rollup',
    describeRoute({
      summary: 'Roll up subtask dates for a project',
      description:
        "<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously roll up subtask dates for tasks in the project with the given `project_gid` whose descendant dates fall outside their current date range. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
      tags: ['Projects'],
      operationId: 'rollupProject',
      responses: {
        '201': {
          description: "Successfully created a job to roll up the project's subtask dates.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(JobCompactSchema) })),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('dates_rollup_progress'),
                Type.Literal('dates_rollup_progress.total_tasks'),
                Type.Literal('dates_rollup_progress.updated_tasks'),
                Type.Literal('new_graph_export'),
                Type.Literal('new_graph_export.completed_at'),
                Type.Literal('new_graph_export.created_at'),
                Type.Literal('new_graph_export.download_url'),
                Type.Literal('new_portfolio'),
                Type.Literal('new_portfolio.name'),
                Type.Literal('new_portfolio.resource_subtype'),
                Type.Literal('new_project'),
                Type.Literal('new_project.name'),
                Type.Literal('new_project.resource_subtype'),
                Type.Literal('new_project_template'),
                Type.Literal('new_project_template.name'),
                Type.Literal('new_resource_export'),
                Type.Literal('new_resource_export.completed_at'),
                Type.Literal('new_resource_export.created_at'),
                Type.Literal('new_resource_export.download_url'),
                Type.Literal('new_task'),
                Type.Literal('new_task.created_by'),
                Type.Literal('new_task.name'),
                Type.Literal('new_task.resource_subtype'),
                Type.Literal('resource_subtype'),
                Type.Literal('status'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/sections',
    describeRoute({
      summary: 'Get sections in a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact records for all sections in the specified project.',
      tags: ['Sections'],
      operationId: 'getSectionsForProject',
      responses: {
        '200': {
          description: 'Successfully retrieved sections in project.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(SectionCompactSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('project'),
                Type.Literal('project.name'),
                Type.Literal('project.resource_subtype'),
                Type.Literal('projects'),
                Type.Literal('projects.name'),
                Type.Literal('projects.resource_subtype'),
                Type.Literal('uri'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/sections',
    describeRoute({
      summary: 'Create a section in a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a new section in a project.\nReturns the full record of the newly created section.',
      tags: ['Sections'],
      operationId: 'createSectionForProject',
      responses: {
        '201': {
          description: 'Successfully created the specified section.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(SectionResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
                Type.Literal('created_at'),
                Type.Literal('name'),
                Type.Literal('project'),
                Type.Literal('project.name'),
                Type.Literal('project.resource_subtype'),
                Type.Literal('projects'),
                Type.Literal('projects.name'),
                Type.Literal('projects.resource_subtype'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(SectionRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/sections/insert',
    describeRoute({
      summary: 'Move or Insert sections',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nMove sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
      tags: ['Sections'],
      operationId: 'insertSectionForProject',
      responses: {
        '200': {
          description: 'Successfully moved the specified section.',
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(ProjectSectionInsertRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/tasks',
    describeRoute({
      summary: 'Get tasks from a project',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
      tags: ['Tasks'],
      operationId: 'getTasksForProject',
      responses: {
        '200': {
          description: "Successfully retrieved the requested project's tasks.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TaskCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          completed_since: Type.Optional(Type.String()),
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
                Type.Literal('offset'),
                Type.Literal('parent'),
                Type.Literal('parent.created_by'),
                Type.Literal('parent.name'),
                Type.Literal('parent.resource_subtype'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('projects'),
                Type.Literal('projects.name'),
                Type.Literal('projects.resource_subtype'),
                Type.Literal('resource_subtype'),
                Type.Literal('start_at'),
                Type.Literal('start_on'),
                Type.Literal('tags'),
                Type.Literal('tags.name'),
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
