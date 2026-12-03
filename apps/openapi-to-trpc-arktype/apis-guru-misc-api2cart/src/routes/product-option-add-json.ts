import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productOptionAddJsonRouter = t.router({
  postProductOptionAddJson: t.procedure
    .input(
      type({
        name: 'string',
        type: "'option_type_select' | 'option_type_text' | 'option_type_radio' | 'option_type_checkbox' | 'option_type_textarea' | 'option_type_readonly' | 'option_type_multiselect' | 'option_type_multicheckbox' | 'option_type_file' | 'option_type_date' | 'option_type_datetime' | 'option_type_time'",
        'product_id?': 'string',
        'default_option_value?': 'string',
        'option_values?': 'string',
        'description?': 'string',
        'avail?': 'boolean',
        'sort_order?': 'number.integer',
        'required?': 'boolean',
        'clear_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'option_id?': 'string', 'product_option_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
