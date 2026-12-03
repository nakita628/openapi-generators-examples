import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendVideoRouter = t.router({
  postSendVideo: t.procedure.output(type({ ok: 'boolean', result: MessageSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
