import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StoredValueBalanceCheckRequestSchema,
  StoredValueBalanceCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const checkBalanceRouter = t.router({
  postCheckBalance: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueBalanceCheckRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueBalanceCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
