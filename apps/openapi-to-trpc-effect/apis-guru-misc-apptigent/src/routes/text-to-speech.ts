import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputTextToSpeechSchema } from '../components'

const t = initTRPC.create()

export const TextToSpeechRouter = t.router({
  postTextToSpeech: t.procedure
    .input(Schema.toStandardSchemaV1(InputTextToSpeechSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
