import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddCustomFieldSettingRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  TableRequestSchema,
  TableUpdateRequestSchema,
} from '../components'

export const tablesHandler = new Hono()
  .get(
    '/tables/:table_gid/records',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
        modified_since: Type.Optional(Type.String({ format: 'date-time' })),
        sort_by: Type.Optional(Type.Literal('created_at')),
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
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('permalink_url'),
              Type.Literal('table'),
              Type.Literal('table.name'),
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
    '/tables',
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
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(TableRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:table_gid',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
    '/tables/:table_gid',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(TableUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:table_gid',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
  .post(
    '/tables/:table_gid/addCustomFieldSetting',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
              Type.Literal('custom_field'),
              Type.Literal('custom_field.date_value'),
              Type.Literal('custom_field.date_value.date'),
              Type.Literal('custom_field.date_value.date_time'),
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
              Type.Literal('custom_field.id_prefix'),
              Type.Literal('custom_field.input_restrictions'),
              Type.Literal('custom_field.is_formula_field'),
              Type.Literal('custom_field.is_lookup_field'),
              Type.Literal('custom_field.multi_enum_values'),
              Type.Literal('custom_field.multi_enum_values.color'),
              Type.Literal('custom_field.multi_enum_values.enabled'),
              Type.Literal('custom_field.multi_enum_values.name'),
              Type.Literal('custom_field.name'),
              Type.Literal('custom_field.number_value'),
              Type.Literal('custom_field.representation_type'),
              Type.Literal('custom_field.text_value'),
              Type.Literal('custom_field.type'),
              Type.Literal('is_important'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(AddCustomFieldSettingRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:table_gid/removeCustomFieldSetting',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(RemoveCustomFieldSettingRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:table_gid/getCustomFieldSettings',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
              Type.Literal('custom_field'),
              Type.Literal('custom_field.date_value'),
              Type.Literal('custom_field.date_value.date'),
              Type.Literal('custom_field.date_value.date_time'),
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
              Type.Literal('custom_field.id_prefix'),
              Type.Literal('custom_field.input_restrictions'),
              Type.Literal('custom_field.is_formula_field'),
              Type.Literal('custom_field.is_lookup_field'),
              Type.Literal('custom_field.multi_enum_values'),
              Type.Literal('custom_field.multi_enum_values.color'),
              Type.Literal('custom_field.multi_enum_values.enabled'),
              Type.Literal('custom_field.multi_enum_values.name'),
              Type.Literal('custom_field.name'),
              Type.Literal('custom_field.number_value'),
              Type.Literal('custom_field.representation_type'),
              Type.Literal('custom_field.text_value'),
              Type.Literal('custom_field.type'),
              Type.Literal('is_important'),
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
    '/tables/:table_gid/custom_field_settings',
    tbValidator('param', Type.Object({ table_gid: Type.String() })),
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
              Type.Literal('custom_field'),
              Type.Literal('custom_field.date_value'),
              Type.Literal('custom_field.date_value.date'),
              Type.Literal('custom_field.date_value.date_time'),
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
              Type.Literal('custom_field.id_prefix'),
              Type.Literal('custom_field.input_restrictions'),
              Type.Literal('custom_field.is_formula_field'),
              Type.Literal('custom_field.is_lookup_field'),
              Type.Literal('custom_field.multi_enum_values'),
              Type.Literal('custom_field.multi_enum_values.color'),
              Type.Literal('custom_field.multi_enum_values.enabled'),
              Type.Literal('custom_field.multi_enum_values.name'),
              Type.Literal('custom_field.name'),
              Type.Literal('custom_field.number_value'),
              Type.Literal('custom_field.representation_type'),
              Type.Literal('custom_field.text_value'),
              Type.Literal('custom_field.type'),
              Type.Literal('is_important'),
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
