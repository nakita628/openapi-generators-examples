import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cardRouter = t.router({
  getCard: t.procedure
    .output(Schema.toStandardSchemaV1(UserCreditCardsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCard: t.procedure
    .output(Schema.toStandardSchemaV1(UserCreditCardAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardCardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserCreditCardUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardCardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserCreditCardDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
