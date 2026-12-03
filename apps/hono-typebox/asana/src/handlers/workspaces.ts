import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ProjectRequestSchema,
  TagCreateTagForWorkspaceRequestSchema,
  UserUpdateRequestSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceRemoveUserRequestSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspace_gid/agents',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/ai_studio/runs',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/ai_studio/seats',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/audit_log_events',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/custom_fields',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/projects',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/projects',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    tbValidator('json', Type.Object({ data: Type.Optional(ProjectRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/projects/search',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/records/search',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tables',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tags',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    '/workspaces/:workspace_gid/tags',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(TagCreateTagForWorkspaceRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tasks/custom_id/:custom_id',
    tbValidator('param', Type.Object({ workspace_gid: Type.String(), custom_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tasks/search',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/teams',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/typeahead',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/users',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/users/:user_gid',
    tbValidator('param', Type.Object({ workspace_gid: Type.String(), user_gid: Type.String() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_gid/users/:user_gid',
    tbValidator('param', Type.Object({ workspace_gid: Type.String(), user_gid: Type.String() })),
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
    tbValidator('json', Type.Object({ data: Type.Optional(UserUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/workspace_memberships',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
              Type.Literal('email_domains'),
              Type.Literal('is_organization'),
              Type.Literal('name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_gid',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
              Type.Literal('email_domains'),
              Type.Literal('is_organization'),
              Type.Literal('name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(WorkspaceCompactSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/addUser',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    tbValidator('json', Type.Object({ data: Type.Optional(WorkspaceAddUserRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/removeUser',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
    tbValidator('json', Type.Object({ data: Type.Optional(WorkspaceRemoveUserRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/events',
    tbValidator('param', Type.Object({ workspace_gid: Type.String() })),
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
        sync: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
