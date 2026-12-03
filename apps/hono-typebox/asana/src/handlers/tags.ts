import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagBaseSchema, TagCreateRequestSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    tbValidator(
      'query',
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
    tbValidator('json', Type.Object({ data: Type.Optional(TagCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag_gid',
    tbValidator('param', Type.Object({ tag_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tags/:tag_gid',
    tbValidator('param', Type.Object({ tag_gid: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('json', Type.Object({ data: Type.Optional(TagBaseSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag_gid',
    tbValidator('param', Type.Object({ tag_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag_gid/tasks',
    tbValidator('param', Type.Object({ tag_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
