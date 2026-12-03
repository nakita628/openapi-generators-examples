import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StateSchema } from '../components'

const t = initTRPC.create()

export const jsonRouter = t.router({
  getJson: t.procedure
    .input(type({ 'namespace?': 'string' }))
    .output(StateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
