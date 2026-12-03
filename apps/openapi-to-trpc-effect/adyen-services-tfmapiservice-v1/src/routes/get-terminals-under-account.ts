import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetTerminalsUnderAccountRequestSchema,
  GetTerminalsUnderAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getTerminalsUnderAccountRouter = t.router({
  postGetTerminalsUnderAccount: t.procedure
    .input(Schema.toStandardSchemaV1(GetTerminalsUnderAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTerminalsUnderAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
