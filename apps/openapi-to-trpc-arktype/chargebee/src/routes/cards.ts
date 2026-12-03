import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCardsCustomerId: t.procedure
    .input(type({ 'customer-id': 'string' }))
    .output(type({ card: CardSchema.describe('Resource object representing card\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
