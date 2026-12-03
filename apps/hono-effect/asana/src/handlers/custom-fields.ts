import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CustomFieldRequestSchema,
  CustomFieldCreateRequestSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
} from '../components'

export const customFieldsHandler = new Hono()
  .post(
    '/custom_fields',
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
                    'asana_created_field',
                    'created_by',
                    'created_by.name',
                    'currency_code',
                    'custom_label',
                    'custom_label_position',
                    'date_value',
                    'date_value.date',
                    'date_value.date_time',
                    'default_access_level',
                    'description',
                    'display_value',
                    'enabled',
                    'enum_options',
                    'enum_options.color',
                    'enum_options.enabled',
                    'enum_options.name',
                    'enum_value',
                    'enum_value.color',
                    'enum_value.enabled',
                    'enum_value.name',
                    'format',
                    'has_notifications_enabled',
                    'html_text_value',
                    'id_prefix',
                    'input_restrictions',
                    'is_formula_field',
                    'is_global_to_workspace',
                    'is_lookup_field',
                    'is_value_read_only',
                    'multi_enum_values',
                    'multi_enum_values.color',
                    'multi_enum_values.enabled',
                    'multi_enum_values.name',
                    'name',
                    'number_value',
                    'people_value',
                    'people_value.name',
                    'precision',
                    'privacy_setting',
                    'reference_value',
                    'reference_value.name',
                    'representation_type',
                    'resource_subtype',
                    'text_value',
                    'type',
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
        Schema.Struct({ data: Schema.optionalKey(CustomFieldCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_fields/:custom_field_gid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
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
                    'asana_created_field',
                    'created_by',
                    'created_by.name',
                    'currency_code',
                    'custom_label',
                    'custom_label_position',
                    'date_value',
                    'date_value.date',
                    'date_value.date_time',
                    'default_access_level',
                    'description',
                    'display_value',
                    'enabled',
                    'enum_options',
                    'enum_options.color',
                    'enum_options.enabled',
                    'enum_options.name',
                    'enum_value',
                    'enum_value.color',
                    'enum_value.enabled',
                    'enum_value.name',
                    'format',
                    'has_notifications_enabled',
                    'html_text_value',
                    'id_prefix',
                    'input_restrictions',
                    'is_formula_field',
                    'is_global_to_workspace',
                    'is_lookup_field',
                    'is_value_read_only',
                    'multi_enum_values',
                    'multi_enum_values.color',
                    'multi_enum_values.enabled',
                    'multi_enum_values.name',
                    'name',
                    'number_value',
                    'people_value',
                    'people_value.name',
                    'precision',
                    'privacy_setting',
                    'reference_value',
                    'reference_value.name',
                    'representation_type',
                    'resource_subtype',
                    'text_value',
                    'type',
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
    '/custom_fields/:custom_field_gid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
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
                    'asana_created_field',
                    'created_by',
                    'created_by.name',
                    'currency_code',
                    'custom_label',
                    'custom_label_position',
                    'date_value',
                    'date_value.date',
                    'date_value.date_time',
                    'default_access_level',
                    'description',
                    'display_value',
                    'enabled',
                    'enum_options',
                    'enum_options.color',
                    'enum_options.enabled',
                    'enum_options.name',
                    'enum_value',
                    'enum_value.color',
                    'enum_value.enabled',
                    'enum_value.name',
                    'format',
                    'has_notifications_enabled',
                    'html_text_value',
                    'id_prefix',
                    'input_restrictions',
                    'is_formula_field',
                    'is_global_to_workspace',
                    'is_lookup_field',
                    'is_value_read_only',
                    'multi_enum_values',
                    'multi_enum_values.color',
                    'multi_enum_values.enabled',
                    'multi_enum_values.name',
                    'name',
                    'number_value',
                    'people_value',
                    'people_value.name',
                    'precision',
                    'privacy_setting',
                    'reference_value',
                    'reference_value.name',
                    'representation_type',
                    'resource_subtype',
                    'text_value',
                    'type',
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
        Schema.Struct({ data: Schema.optionalKey(CustomFieldRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_fields/:custom_field_gid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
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
    '/custom_fields/:custom_field_gid/enum_options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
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
              Schema.decodeTo(Schema.Array(Schema.Literals(['color', 'enabled', 'name']))),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(EnumOptionRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options/insert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
    ),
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
              Schema.decodeTo(Schema.Array(Schema.Literals(['color', 'enabled', 'name']))),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(EnumOptionInsertRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
