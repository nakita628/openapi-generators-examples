import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const anyOfWithTypeRouter = t.router({
  postAnyOfWithType: t.procedure.input(type({ 'event?': 'string | string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
