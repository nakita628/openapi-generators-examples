import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddCustomFieldSettingRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  TableRequestSchema,
  TableUpdateRequestSchema,
} from '../components'

export const tablesHandler = new Hono()
  .get(
    '/tables/:table_gid/records',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
          modified_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort_by: Schema.optionalKey(Schema.Literal('created_at')),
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
                    'comment_count',
                    'created_at',
                    'created_by',
                    'created_by.name',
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
                    'default_access_level',
                    'deleted_at',
                    'is_in_archived_table',
                    'modified_at',
                    'name',
                    'offset',
                    'path',
                    'permalink_url',
                    'table',
                    'table.name',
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
    '/tables',
    sValidator(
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
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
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
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'default_access_level',
                    'modified_at',
                    'name',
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TableRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:table_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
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
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'default_access_level',
                    'modified_at',
                    'name',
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
    '/tables/:table_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
                    'custom_field_settings',
                    'custom_field_settings.custom_field',
                    'custom_field_settings.custom_field.date_value',
                    'custom_field_settings.custom_field.date_value.date',
                    'custom_field_settings.custom_field.date_value.date_time',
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
                    'custom_field_settings.custom_field.id_prefix',
                    'custom_field_settings.custom_field.input_restrictions',
                    'custom_field_settings.custom_field.is_formula_field',
                    'custom_field_settings.custom_field.is_lookup_field',
                    'custom_field_settings.custom_field.multi_enum_values',
                    'custom_field_settings.custom_field.multi_enum_values.color',
                    'custom_field_settings.custom_field.multi_enum_values.enabled',
                    'custom_field_settings.custom_field.multi_enum_values.name',
                    'custom_field_settings.custom_field.name',
                    'custom_field_settings.custom_field.number_value',
                    'custom_field_settings.custom_field.representation_type',
                    'custom_field_settings.custom_field.text_value',
                    'custom_field_settings.custom_field.type',
                    'custom_field_settings.is_important',
                    'default_access_level',
                    'modified_at',
                    'name',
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(TableUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:table_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
    '/tables/:table_gid/addCustomFieldSetting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
                    'custom_field.date_value',
                    'custom_field.date_value.date',
                    'custom_field.date_value.date_time',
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
                    'custom_field.id_prefix',
                    'custom_field.input_restrictions',
                    'custom_field.is_formula_field',
                    'custom_field.is_lookup_field',
                    'custom_field.multi_enum_values',
                    'custom_field.multi_enum_values.color',
                    'custom_field.multi_enum_values.enabled',
                    'custom_field.multi_enum_values.name',
                    'custom_field.name',
                    'custom_field.number_value',
                    'custom_field.representation_type',
                    'custom_field.text_value',
                    'custom_field.type',
                    'is_important',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AddCustomFieldSettingRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:table_gid/removeCustomFieldSetting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RemoveCustomFieldSettingRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:table_gid/getCustomFieldSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
                    'custom_field.date_value',
                    'custom_field.date_value.date',
                    'custom_field.date_value.date_time',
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
                    'custom_field.id_prefix',
                    'custom_field.input_restrictions',
                    'custom_field.is_formula_field',
                    'custom_field.is_lookup_field',
                    'custom_field.multi_enum_values',
                    'custom_field.multi_enum_values.color',
                    'custom_field.multi_enum_values.enabled',
                    'custom_field.multi_enum_values.name',
                    'custom_field.name',
                    'custom_field.number_value',
                    'custom_field.representation_type',
                    'custom_field.text_value',
                    'custom_field.type',
                    'is_important',
                    'offset',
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
    '/tables/:table_gid/custom_field_settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table_gid: Schema.String }))),
    sValidator(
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
                    'custom_field.date_value',
                    'custom_field.date_value.date',
                    'custom_field.date_value.date_time',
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
                    'custom_field.id_prefix',
                    'custom_field.input_restrictions',
                    'custom_field.is_formula_field',
                    'custom_field.is_lookup_field',
                    'custom_field.multi_enum_values',
                    'custom_field.multi_enum_values.color',
                    'custom_field.multi_enum_values.enabled',
                    'custom_field.multi_enum_values.name',
                    'custom_field.name',
                    'custom_field.number_value',
                    'custom_field.representation_type',
                    'custom_field.text_value',
                    'custom_field.type',
                    'is_important',
                    'offset',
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
