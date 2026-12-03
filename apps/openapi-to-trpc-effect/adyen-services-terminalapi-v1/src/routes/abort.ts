import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AbortRequestSchema, AbortResponseSchema } from '../components'

const t = initTRPC.create()

export const abortRouter = t.router({
  postAbort: t.procedure
    .input(Schema.toStandardSchemaV1(AbortRequestSchema))
    .output(Schema.toStandardSchemaV1(AbortResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
