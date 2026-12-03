import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CustomFieldRequestSchema,
  CustomFieldCreateRequestSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
} from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/custom_fields',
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
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CustomFieldCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_fields/:custom_field_gid',
    tbValidator('param', Type.Object({ custom_field_gid: Type.String() })),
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
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_fields/:custom_field_gid',
    tbValidator('param', Type.Object({ custom_field_gid: Type.String() })),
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
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CustomFieldRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_fields/:custom_field_gid',
    tbValidator('param', Type.Object({ custom_field_gid: Type.String() })),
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
    '/custom_fields/:custom_field_gid/enum_options',
    tbValidator('param', Type.Object({ custom_field_gid: Type.String() })),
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
            Type.Union([Type.Literal('color'), Type.Literal('enabled'), Type.Literal('name')]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(EnumOptionRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options/insert',
    tbValidator('param', Type.Object({ custom_field_gid: Type.String() })),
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
            Type.Union([Type.Literal('color'), Type.Literal('enabled'), Type.Literal('name')]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(EnumOptionInsertRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
