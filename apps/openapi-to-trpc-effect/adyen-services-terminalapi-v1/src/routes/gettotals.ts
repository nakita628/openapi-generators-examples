import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTotalsRequestSchema, GetTotalsResponseSchema } from '../components'

const t = initTRPC.create()

export const gettotalsRouter = t.router({
  postGettotals: t.procedure
    .input(Schema.toStandardSchemaV1(GetTotalsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTotalsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
