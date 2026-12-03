import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTokenBalanceRequestSchema, GetTokenBalanceSchema } from '../components'

const t = initTRPC.create()

export const getTokenBalanceRouter = t.router({
  postGetTokenBalance: t.procedure
    .input(Schema.toStandardSchemaV1(GetTokenBalanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTokenBalanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
