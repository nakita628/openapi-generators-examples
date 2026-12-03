import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const setChatPhotoRouter = t.router({
  postSetChatPhoto: t.procedure.output(type({ ok: 'boolean', result: 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
