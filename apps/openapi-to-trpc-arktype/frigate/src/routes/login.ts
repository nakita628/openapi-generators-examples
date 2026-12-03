import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppPostLoginBodySchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(AppPostLoginBodySchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
