import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CaptureRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const captureRouter = t.router({
  postCapture: t.procedure
    .input(Schema.toStandardSchemaV1(CaptureRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
