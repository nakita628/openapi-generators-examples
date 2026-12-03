import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminRequestSchema, AdminResponseSchema } from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdmin: t.procedure
    .input(Schema.toStandardSchemaV1(AdminRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
