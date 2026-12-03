import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RecurringDetailsRequestSchema, RecurringDetailsResultSchema } from '../components'

const t = initTRPC.create()

export const listRecurringDetailsRouter = t.router({
  postListRecurringDetails: t.procedure
    .input(Schema.toStandardSchemaV1(RecurringDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(RecurringDetailsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
