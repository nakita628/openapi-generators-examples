import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetStoresUnderAccountRequestSchema,
  GetStoresUnderAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getStoresUnderAccountRouter = t.router({
  postGetStoresUnderAccount: t.procedure
    .input(Schema.toStandardSchemaV1(GetStoresUnderAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(GetStoresUnderAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
