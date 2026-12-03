import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StoredValueBalanceMergeRequestSchema,
  StoredValueBalanceMergeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mergeBalanceRouter = t.router({
  postMergeBalance: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueBalanceMergeRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueBalanceMergeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
