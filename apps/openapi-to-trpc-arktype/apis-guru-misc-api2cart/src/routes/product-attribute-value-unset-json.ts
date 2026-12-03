import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productAttributeValueUnsetJsonRouter = t.router({
  postProductAttributeValueUnsetJson: t.procedure
    .input(
      type({
        product_id: 'string',
        attribute_id: 'string',
        'store_id?': 'string',
        'include_default?': 'boolean',
        'reindex?': 'boolean',
        'clear_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'success?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
