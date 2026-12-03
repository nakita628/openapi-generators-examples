import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mockRouter = t.router({
  postMockFail: t.procedure.output(type('unknown | unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMockMirrorBody: t.procedure.output(type('unknown | unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
