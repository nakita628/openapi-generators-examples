import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const validateForVoiceRouter = t.router({
  postValidateForVoice: t.procedure
    .input(type({ number: 'string', 'callback?': 'string.url' }))
    .output(type({ 'code?': 'string', 'error?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
