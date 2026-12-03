import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectTemplateCompactSchema,
  TeamAddUserRequestSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  UserCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:team_gid/custom_field_settings',
    describeRoute({
      summary: "Get a team's custom fields",
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns a list of all of the custom fields settings on a team, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      tags: ['Custom field settings'],
      operationId: 'getCustomFieldSettingsForTeam',
      responses: {
        '200': {
          description: 'Successfully retrieved custom field settings objects for a team.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CustomFieldSettingResponseSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_gid/project_templates',
    describeRoute({
      summary: "Get a team's project templates",
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the team.',
      tags: ['Project templates'],
      operationId: 'getProjectTemplatesForTeam',
      responses: {
        '200': {
          description: "Successfully retrieved the requested team's project templates.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(ProjectTemplateCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['project_templates:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
                    'color',
                    'description',
                    'html_description',
                    'name',
                    'offset',
                    'owner',
                    'path',
                    'public',
                    'requested_dates',
                    'requested_dates.description',
                    'requested_dates.name',
                    'requested_roles',
                    'requested_roles.name',
                    'team',
                    'team.name',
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
    '/teams/:team_gid/projects',
    describeRoute({
      summary: "Get a team's projects",
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for all projects in the team.',
      tags: ['Projects'],
      operationId: 'getProjectsForTeam',
      responses: {
        '200': {
          description: "Successfully retrieved the requested team's projects.",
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
    '/teams/:team_gid/projects',
    describeRoute({
      summary: 'Create a project in a team',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a project shared with the given team.\n\nReturns the full record of the newly created project.',
      tags: ['Projects'],
      operationId: 'createProjectForTeam',
      responses: {
        '201': {
          description: 'Successfully created the specified project.',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
    '/teams/:team_gid/team_memberships',
    describeRoute({
      summary: 'Get memberships from a team',
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team memberships for the team.',
      tags: ['Team memberships'],
      operationId: 'getTeamMembershipsForTeam',
      responses: {
        '200': {
          description: "Successfully retrieved the requested team's memberships.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
                    'is_admin',
                    'is_guest',
                    'is_limited_access',
                    'offset',
                    'path',
                    'team',
                    'team.name',
                    'uri',
                    'user',
                    'user.name',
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
    '/teams',
    describeRoute({
      summary: 'Create a team',
      description: 'Creates a team within the current workspace.',
      tags: ['Teams'],
      operationId: 'createTeam',
      responses: {
        '201': {
          description: 'Successfully created a new team.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TeamResponseSchema) }),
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
                    'organization',
                    'organization.name',
                    'permalink_url',
                    'team_content_management_access_level',
                    'team_member_removal_access_level',
                    'visibility',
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
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TeamRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_gid',
    describeRoute({
      summary: 'Get a team',
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the full record for a single team.',
      tags: ['Teams'],
      operationId: 'getTeam',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single team.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TeamResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
                    'organization',
                    'organization.name',
                    'permalink_url',
                    'team_content_management_access_level',
                    'team_member_removal_access_level',
                    'visibility',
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
    '/teams/:team_gid',
    describeRoute({
      summary: 'Update a team',
      description: 'Updates a team within the current workspace.',
      tags: ['Teams'],
      operationId: 'updateTeam',
      responses: {
        '200': {
          description: 'Successfully updated the team.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TeamResponseSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
                    'organization',
                    'organization.name',
                    'permalink_url',
                    'team_content_management_access_level',
                    'team_member_removal_access_level',
                    'visibility',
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
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TeamRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:team_gid/addUser',
    describeRoute({
      summary: 'Add a user to a team',
      description:
        'The user making this call must be a member of the team in order to add others. The user being added must exist in the same organization as the team.\n\nReturns the complete team membership record for the newly added user.',
      tags: ['Teams'],
      operationId: 'addUserForTeam',
      responses: {
        '200': {
          description: 'Successfully added user to the team.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(TeamMembershipCompactSchema) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
                    'is_admin',
                    'is_guest',
                    'is_limited_access',
                    'team',
                    'team.name',
                    'user',
                    'user.name',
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
        Schema.Struct({ data: Schema.optionalKey(TeamAddUserRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:team_gid/removeUser',
    describeRoute({
      summary: 'Remove a user from a team',
      description:
        'The user making this call must be a member of the team in order to remove themselves or others.',
      tags: ['Teams'],
      operationId: 'removeUserForTeam',
      responses: {
        '200': {
          description: 'Returns an empty data record',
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
        Schema.Struct({ data: Schema.optionalKey(TeamRemoveUserRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:team_gid/users',
    describeRoute({
      summary: 'Get users in a team',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the compact records for all users that are members of the team.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      tags: ['Users'],
      operationId: 'getUsersForTeam',
      responses: {
        '200': {
          description:
            'Returns the user records for all the members of the team, including guests and limited access users.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserCompactSchema)) }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String }))),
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
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
