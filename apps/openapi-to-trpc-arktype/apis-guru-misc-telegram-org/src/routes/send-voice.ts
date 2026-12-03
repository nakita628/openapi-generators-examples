import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendVoiceRouter = t.router({
  postSendVoice: t.procedure.output(type({ ok: 'boolean', result: MessageSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
