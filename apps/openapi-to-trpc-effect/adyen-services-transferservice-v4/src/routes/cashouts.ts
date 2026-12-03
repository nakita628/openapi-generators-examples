import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CashOutInfoSchema, CashOutSchema } from '../components'

const t = initTRPC.create()

export const cashoutsRouter = t.router({
  postCashouts: t.procedure
    .input(Schema.toStandardSchemaV1(CashOutInfoSchema))
    .output(Schema.toStandardSchemaV1(CashOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
