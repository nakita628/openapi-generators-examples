import { initTRPC, TRPCError } from '@trpc/server'
import { InputTextToSpeechSchema } from '../components'

const t = initTRPC.create()

export const TextToSpeechRouter = t.router({
  postTextToSpeech: t.procedure.input(InputTextToSpeechSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
