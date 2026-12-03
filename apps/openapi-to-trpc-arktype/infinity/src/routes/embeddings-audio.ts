import { initTRPC, TRPCError } from '@trpc/server'
import { AudioEmbeddingInputSchema, OpenAIEmbeddingResultSchema } from '../components'

const t = initTRPC.create()

export const embeddingsAudioRouter = t.router({
  postEmbeddingsAudio: t.procedure
    .input(AudioEmbeddingInputSchema)
    .output(OpenAIEmbeddingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
