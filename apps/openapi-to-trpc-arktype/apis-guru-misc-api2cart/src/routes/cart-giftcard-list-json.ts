import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCartGiftCardListSchema } from '../components'

const t = initTRPC.create()

export const cartGiftcardListJsonRouter = t.router({
  getCartGiftcardListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'store_id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseCartGiftCardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
