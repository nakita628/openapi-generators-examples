import { t, type UnwrapSchema } from 'elysia'

export const ProductOptionAddJsonModel = {
  ProductOptionAddQuery: t.Object({
    name: t.String(),
    type: t.UnionEnum(
      [
        'option_type_select',
        'option_type_text',
        'option_type_radio',
        'option_type_checkbox',
        'option_type_textarea',
        'option_type_readonly',
        'option_type_multiselect',
        'option_type_multicheckbox',
        'option_type_file',
        'option_type_date',
        'option_type_datetime',
        'option_type_time',
      ],
      { default: undefined },
    ),
    product_id: t.Optional(t.String()),
    default_option_value: t.Optional(t.String()),
    option_values: t.Optional(t.String()),
    description: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    required: t.Optional(t.Boolean({ default: false })),
    clear_cache: t.Optional(t.Boolean({ default: true })),
  }),
  ProductOptionAddResponse200: t.Object({
    result: t.Optional(
      t.Object({ option_id: t.Optional(t.String()), product_option_id: t.Optional(t.String()) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductOptionAddJsonModel = {
  [k in keyof typeof ProductOptionAddJsonModel]: UnwrapSchema<(typeof ProductOptionAddJsonModel)[k]>
}
