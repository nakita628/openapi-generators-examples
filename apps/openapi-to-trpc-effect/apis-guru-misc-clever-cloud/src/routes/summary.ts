import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SummarySchema } from '../components'

const t = initTRPC.create()

export const summaryRouter = t.router({
  getSummary: t.procedure.output(Schema.toStandardSchemaV1(SummarySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
