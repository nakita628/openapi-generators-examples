import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEthereumBalanceRequestSchema, GetEthereumBalanceSchema } from '../components'

const t = initTRPC.create()

export const getEthereumBalanceRouter = t.router({
  postGetEthereumBalance: t.procedure
    .input(Schema.toStandardSchemaV1(GetEthereumBalanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEthereumBalanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
