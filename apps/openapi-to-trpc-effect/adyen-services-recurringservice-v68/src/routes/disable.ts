import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableRequestSchema, DisableResultSchema } from '../components'

const t = initTRPC.create()

export const disableRouter = t.router({
  postDisable: t.procedure
    .input(Schema.toStandardSchemaV1(DisableRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
