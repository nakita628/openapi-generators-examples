import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountHolderBalanceRequestSchema,
  AccountHolderBalanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountHolderBalanceRouter = t.router({
  postAccountHolderBalance: t.procedure
    .input(Schema.toStandardSchemaV1(AccountHolderBalanceRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountHolderBalanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
