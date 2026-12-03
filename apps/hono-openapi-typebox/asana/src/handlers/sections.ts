import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  NextPageSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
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

export const sectionsHandler = new Hono()
  .get(
    '/sections/:section_gid',
    describeRoute({
      summary: 'Get a section',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the complete record for a single section.',
      tags: ['Sections'],
      operationId: 'getSection',
      responses: {
        '200': {
          description: 'Successfully retrieved section.',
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
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ section_gid: Type.String() }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sections/:section_gid',
    describeRoute({
      summary: 'Update a section',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged. (note that\nat this time, the only field that can be updated is the `name` field.)\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated section record.',
      tags: ['Sections'],
      operationId: 'updateSection',
      responses: {
        '200': {
          description: 'Successfully updated the specified section.',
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
    validator('param', toStandardSchemaV1(Type.Object({ section_gid: Type.String() }))),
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
  .delete(
    '/sections/:section_gid',
    describeRoute({
      summary: 'Delete a section',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be deleted by making a DELETE request on\nthe URL for that section.\n\nNote that sections must be empty to be deleted.\n\nThe last remaining section cannot be deleted.\n\nReturns an empty data block.',
      tags: ['Sections'],
      operationId: 'deleteSection',
      responses: {
        '200': {
          description: 'Successfully deleted the specified section.',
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
    validator('param', toStandardSchemaV1(Type.Object({ section_gid: Type.String() }))),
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
    '/sections/:section_gid/addTask',
    describeRoute({
      summary: 'Add task to section',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdd a task to a specific, existing section. This will remove the task from other sections of the project.\n\nThe task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.\n\nThis does not work for separators (tasks with the resource_subtype of section).',
      tags: ['Sections'],
      operationId: 'addTaskForSection',
      responses: {
        '200': {
          description: 'Successfully added the task.',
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
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ section_gid: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ data: Type.Optional(SectionTaskInsertRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sections/:section_gid/tasks',
    describeRoute({
      summary: 'Get tasks from a section',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n*Board view only*: Returns the compact section records for all tasks within the given section.',
      tags: ['Tasks'],
      operationId: 'getTasksForSection',
      responses: {
        '200': {
          description: "Successfully retrieved the section's tasks.",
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
    validator('param', toStandardSchemaV1(Type.Object({ section_gid: Type.String() }))),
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
          completed_since: Type.Optional(Type.String()),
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
