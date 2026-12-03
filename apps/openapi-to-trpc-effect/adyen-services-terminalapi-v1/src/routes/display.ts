import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisplayRequestSchema, DisplayResponseSchema } from '../components'

const t = initTRPC.create()

export const displayRouter = t.router({
  postDisplay: t.procedure
    .input(Schema.toStandardSchemaV1(DisplayRequestSchema))
    .output(Schema.toStandardSchemaV1(DisplayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
