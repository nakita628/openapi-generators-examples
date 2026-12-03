import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisablePermitRequestSchema, DisablePermitResultSchema } from '../components'

const t = initTRPC.create()

export const disablePermitRouter = t.router({
  postDisablePermit: t.procedure
    .input(Schema.toStandardSchemaV1(DisablePermitRequestSchema))
    .output(Schema.toStandardSchemaV1(DisablePermitResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
