import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardDetailsRequestSchema, CardDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const cardDetailsRouter = t.router({
  postCardDetails: t.procedure
    .input(Schema.toStandardSchemaV1(CardDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(CardDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
