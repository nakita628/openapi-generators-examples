import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserDetailsSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .input(type({ 'onlyId?': 'boolean' }))
    .output(UserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
