import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DealItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const dealItemRouter = t.router({
  getDealItem: t.procedure
    .input(
      type({
        'category_ids?': 'string',
        'commissionable?': 'string',
        'delivery_country?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(DealItemSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
