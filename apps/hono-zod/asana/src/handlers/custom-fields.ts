import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CustomFieldCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_fields/:custom_field_gid',
    sValidator('param', z.object({ custom_field_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_fields/:custom_field_gid',
    sValidator('param', z.object({ custom_field_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CustomFieldRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_fields/:custom_field_gid',
    sValidator('param', z.object({ custom_field_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options',
    sValidator('param', z.object({ custom_field_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'enabled', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: EnumOptionRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options/insert',
    sValidator('param', z.object({ custom_field_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'enabled', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: EnumOptionInsertRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
