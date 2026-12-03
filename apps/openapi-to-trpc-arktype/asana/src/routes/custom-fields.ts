import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  EnumOptionSchema,
} from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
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
          ),
        ).array(),
        'data?': CustomFieldCreateRequestSchema,
      }),
    )
    .output(type({ 'data?': CustomFieldResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsCustomFieldGid: t.procedure
    .input(
      type({
        custom_field_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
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
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': CustomFieldResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsCustomFieldGid: t.procedure
    .input(
      type({
        custom_field_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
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
          ),
        ).array(),
        'data?': CustomFieldRequestSchema,
      }),
    )
    .output(type({ 'data?': CustomFieldResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsCustomFieldGid: t.procedure
    .input(type({ custom_field_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptions: t.procedure
    .input(
      type({
        custom_field_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'color' | 'enabled' | 'name'").array(),
        'data?': EnumOptionRequestSchema,
      }),
    )
    .output(type({ 'data?': EnumOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptionsInsert: t.procedure
    .input(
      type({
        custom_field_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'color' | 'enabled' | 'name'").array(),
        'data?': EnumOptionInsertRequestSchema,
      }),
    )
    .output(type({ 'data?': EnumOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
