import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartGiftcardCountJsonRouter = t.router({
  getCartGiftcardCountJson: t.procedure
    .input(type({ 'store_id?': 'string' }))
    .output(
      type({
        'result?': type({ 'gift_cards_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
