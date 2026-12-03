import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const getMeRouter = t.router({
  postGetMe: t.procedure.output(type({ ok: 'boolean', result: UserSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
