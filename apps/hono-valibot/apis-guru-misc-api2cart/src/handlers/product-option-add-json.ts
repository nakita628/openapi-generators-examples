import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productOptionAddJsonHandler = new Hono().post(
  '/product.option.add.json',
  sValidator(
    'query',
    v.object({
      name: v.string(),
      type: v.picklist([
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
      ]),
      product_id: v.optional(v.string()),
      default_option_value: v.optional(v.string()),
      option_values: v.optional(v.string()),
      description: v.optional(v.string()),
      avail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      sort_order: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      required: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      clear_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
