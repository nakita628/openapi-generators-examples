import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productImageUpdateJsonRouter = t.router({
  putProductImageUpdateJson: t.procedure
    .input(
      type({
        product_id: 'string',
        'image_name?': 'string',
        'type?': 'string',
        'label?': 'string',
        'position?': 'number.integer',
        id: 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'hidden?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
