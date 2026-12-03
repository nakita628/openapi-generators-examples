import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendMediaGroupRouter = t.router({
  postSendMediaGroup: t.procedure
    .output(type({ ok: 'boolean', result: type(MessageSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
