import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardResumeSchema, CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure.output(type(CardResumeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure
    .input(type({ cardId: 'string' }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
