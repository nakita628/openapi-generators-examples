import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cardRouter = t.router({
  getCard: t.procedure.output(UserCreditCardsListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCard: t.procedure.output(UserCreditCardAddResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCardCardId: t.procedure
    .input(type({ card_id: 'string' }))
    .output(UserCreditCardUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardCardId: t.procedure
    .input(type({ card_id: 'string' }))
    .output(UserCreditCardDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
