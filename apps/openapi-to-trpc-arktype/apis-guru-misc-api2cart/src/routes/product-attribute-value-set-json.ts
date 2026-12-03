import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productAttributeValueSetJsonRouter = t.router({
  postProductAttributeValueSetJson: t.procedure
    .input(
      type({
        product_id: 'string',
        'attribute_id?': 'string',
        'attribute_group_id?': 'string',
        'attribute_name?': 'string',
        'value?': 'string',
        'value_id?': 'number.integer',
        'lang_id?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'attribute_id?': 'string',
          'product_id?': 'string',
          'value_id?': 'string',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
