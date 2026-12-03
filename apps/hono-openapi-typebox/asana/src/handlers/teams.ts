import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CustomFieldSettingResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(ProjectTemplateCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['project_templates:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('owner'),
                Type.Literal('path'),
                Type.Literal('public'),
                Type.Literal('requested_dates'),
                Type.Literal('requested_dates.description'),
                Type.Literal('requested_dates.name'),
                Type.Literal('requested_roles'),
                Type.Literal('requested_roles.name'),
                Type.Literal('team'),
                Type.Literal('team.name'),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TeamMembershipCompactSchema)),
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
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                Type.Literal('is_admin'),
                Type.Literal('is_guest'),
                Type.Literal('is_limited_access'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('uri'),
                Type.Literal('user'),
                Type.Literal('user.name'),
              ]),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamResponseSchema) })),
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
                Type.Literal('organization'),
                Type.Literal('organization.name'),
                Type.Literal('permalink_url'),
                Type.Literal('team_content_management_access_level'),
                Type.Literal('team_member_removal_access_level'),
                Type.Literal('visibility'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamRequestSchema) }))),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                Type.Literal('organization'),
                Type.Literal('organization.name'),
                Type.Literal('permalink_url'),
                Type.Literal('team_content_management_access_level'),
                Type.Literal('team_member_removal_access_level'),
                Type.Literal('visibility'),
              ]),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                Type.Literal('organization'),
                Type.Literal('organization.name'),
                Type.Literal('permalink_url'),
                Type.Literal('team_content_management_access_level'),
                Type.Literal('team_member_removal_access_level'),
                Type.Literal('visibility'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamRequestSchema) }))),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TeamMembershipCompactSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
                Type.Literal('is_admin'),
                Type.Literal('is_guest'),
                Type.Literal('is_limited_access'),
                Type.Literal('team'),
                Type.Literal('team.name'),
                Type.Literal('user'),
                Type.Literal('user.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamAddUserRequestSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(TeamRemoveUserRequestSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ team_gid: Type.String() }))),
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
