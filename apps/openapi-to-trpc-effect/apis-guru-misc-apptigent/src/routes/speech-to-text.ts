import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const SpeechToTextRouter = t.router({
  postSpeechToText: t.procedure
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
