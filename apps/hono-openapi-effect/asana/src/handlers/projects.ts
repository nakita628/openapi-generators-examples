import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CustomFieldSettingResponseSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'custom_field',
                    'custom_field.asana_created_field',
                    'custom_field.created_by',
                    'custom_field.created_by.name',
                    'custom_field.currency_code',
                    'custom_field.custom_label',
                    'custom_field.custom_label_position',
                    'custom_field.date_value',
                    'custom_field.date_value.date',
                    'custom_field.date_value.date_time',
                    'custom_field.default_access_level',
                    'custom_field.description',
                    'custom_field.display_value',
                    'custom_field.enabled',
                    'custom_field.enum_options',
                    'custom_field.enum_options.color',
                    'custom_field.enum_options.enabled',
                    'custom_field.enum_options.name',
                    'custom_field.enum_value',
                    'custom_field.enum_value.color',
                    'custom_field.enum_value.enabled',
                    'custom_field.enum_value.name',
                    'custom_field.format',
                    'custom_field.has_notifications_enabled',
                    'custom_field.html_text_value',
                    'custom_field.id_prefix',
                    'custom_field.input_restrictions',
                    'custom_field.is_formula_field',
                    'custom_field.is_global_to_workspace',
                    'custom_field.is_lookup_field',
                    'custom_field.is_value_read_only',
                    'custom_field.multi_enum_values',
                    'custom_field.multi_enum_values.color',
                    'custom_field.multi_enum_values.enabled',
                    'custom_field.multi_enum_values.name',
                    'custom_field.name',
                    'custom_field.number_value',
                    'custom_field.people_value',
                    'custom_field.people_value.name',
                    'custom_field.precision',
                    'custom_field.privacy_setting',
                    'custom_field.reference_value',
                    'custom_field.reference_value.name',
                    'custom_field.representation_type',
                    'custom_field.resource_subtype',
                    'custom_field.text_value',
                    'custom_field.type',
                    'is_important',
                    'offset',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'path',
                    'project',
                    'project.name',
                    'project.resource_subtype',
                    'uri',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectBriefResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'html_text',
                    'permalink_url',
                    'project',
                    'project.name',
                    'project.resource_subtype',
                    'text',
                    'title',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectBriefRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProjectMembershipCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'access_level',
                    'member',
                    'member.name',
                    'offset',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'path',
                    'uri',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProjectPortfolioSettingCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'is_access_control_inherited',
                    'offset',
                    'path',
                    'portfolio',
                    'project',
                    'uri',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProjectStatusCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'author',
                    'author.name',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'html_text',
                    'modified_at',
                    'offset',
                    'path',
                    'text',
                    'title',
                    'uri',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectStatusResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'author',
                    'author.name',
                    'color',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'html_text',
                    'modified_at',
                    'text',
                    'title',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectStatusRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProjectCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          custom_type: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectRequestSchema) })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectUpdateRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:delete'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'dates_rollup_progress',
                    'dates_rollup_progress.total_tasks',
                    'dates_rollup_progress.updated_tasks',
                    'new_graph_export',
                    'new_graph_export.completed_at',
                    'new_graph_export.created_at',
                    'new_graph_export.download_url',
                    'new_portfolio',
                    'new_portfolio.name',
                    'new_portfolio.resource_subtype',
                    'new_project',
                    'new_project.name',
                    'new_project.resource_subtype',
                    'new_project_template',
                    'new_project_template.name',
                    'new_resource_export',
                    'new_resource_export.completed_at',
                    'new_resource_export.created_at',
                    'new_resource_export.download_url',
                    'new_task',
                    'new_task.created_by',
                    'new_task.name',
                    'new_task.resource_subtype',
                    'resource_subtype',
                    'status',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectDuplicateRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CustomFieldSettingResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'custom_field',
                    'custom_field.asana_created_field',
                    'custom_field.created_by',
                    'custom_field.created_by.name',
                    'custom_field.currency_code',
                    'custom_field.custom_label',
                    'custom_field.custom_label_position',
                    'custom_field.date_value',
                    'custom_field.date_value.date',
                    'custom_field.date_value.date_time',
                    'custom_field.default_access_level',
                    'custom_field.description',
                    'custom_field.display_value',
                    'custom_field.enabled',
                    'custom_field.enum_options',
                    'custom_field.enum_options.color',
                    'custom_field.enum_options.enabled',
                    'custom_field.enum_options.name',
                    'custom_field.enum_value',
                    'custom_field.enum_value.color',
                    'custom_field.enum_value.enabled',
                    'custom_field.enum_value.name',
                    'custom_field.format',
                    'custom_field.has_notifications_enabled',
                    'custom_field.html_text_value',
                    'custom_field.id_prefix',
                    'custom_field.input_restrictions',
                    'custom_field.is_formula_field',
                    'custom_field.is_global_to_workspace',
                    'custom_field.is_lookup_field',
                    'custom_field.is_value_read_only',
                    'custom_field.multi_enum_values',
                    'custom_field.multi_enum_values.color',
                    'custom_field.multi_enum_values.enabled',
                    'custom_field.multi_enum_values.name',
                    'custom_field.name',
                    'custom_field.number_value',
                    'custom_field.people_value',
                    'custom_field.people_value.name',
                    'custom_field.precision',
                    'custom_field.privacy_setting',
                    'custom_field.reference_value',
                    'custom_field.reference_value.name',
                    'custom_field.representation_type',
                    'custom_field.resource_subtype',
                    'custom_field.text_value',
                    'custom_field.type',
                    'is_important',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'project',
                    'project.name',
                    'project.resource_subtype',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AddCustomFieldSettingRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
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
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RemoveCustomFieldSettingRequestSchema) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TaskCountResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'num_completed_milestones',
                    'num_completed_tasks',
                    'num_incomplete_milestones',
                    'num_incomplete_tasks',
                    'num_milestones',
                    'num_tasks',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AddMembersRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RemoveMembersRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AddFollowersRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RemoveFollowersRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'dates_rollup_progress',
                    'dates_rollup_progress.total_tasks',
                    'dates_rollup_progress.updated_tasks',
                    'new_graph_export',
                    'new_graph_export.completed_at',
                    'new_graph_export.created_at',
                    'new_graph_export.download_url',
                    'new_portfolio',
                    'new_portfolio.name',
                    'new_portfolio.resource_subtype',
                    'new_project',
                    'new_project.name',
                    'new_project.resource_subtype',
                    'new_project_template',
                    'new_project_template.name',
                    'new_resource_export',
                    'new_resource_export.completed_at',
                    'new_resource_export.created_at',
                    'new_resource_export.download_url',
                    'new_task',
                    'new_task.created_by',
                    'new_task.name',
                    'new_task.resource_subtype',
                    'resource_subtype',
                    'status',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectSaveAsTemplateRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'dates_rollup_progress',
                    'dates_rollup_progress.total_tasks',
                    'dates_rollup_progress.updated_tasks',
                    'new_graph_export',
                    'new_graph_export.completed_at',
                    'new_graph_export.created_at',
                    'new_graph_export.download_url',
                    'new_portfolio',
                    'new_portfolio.name',
                    'new_portfolio.resource_subtype',
                    'new_project',
                    'new_project.name',
                    'new_project.resource_subtype',
                    'new_project_template',
                    'new_project_template.name',
                    'new_resource_export',
                    'new_resource_export.completed_at',
                    'new_resource_export.created_at',
                    'new_resource_export.download_url',
                    'new_task',
                    'new_task.created_by',
                    'new_task.name',
                    'new_task.resource_subtype',
                    'resource_subtype',
                    'status',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(SectionCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'name',
                    'offset',
                    'path',
                    'project',
                    'project.name',
                    'project.resource_subtype',
                    'projects',
                    'projects.name',
                    'projects.resource_subtype',
                    'uri',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SectionResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'name',
                    'project',
                    'project.name',
                    'project.resource_subtype',
                    'projects',
                    'projects.name',
                    'projects.resource_subtype',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SectionRequestSchema) })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectSectionInsertRequestSchema) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TaskCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed_since: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                    'offset',
                    'parent',
                    'parent.created_by',
                    'parent.name',
                    'parent.resource_subtype',
                    'path',
                    'permalink_url',
                    'projects',
                    'projects.name',
                    'projects.resource_subtype',
                    'resource_subtype',
                    'start_at',
                    'start_on',
                    'tags',
                    'tags.name',
                    'uri',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
