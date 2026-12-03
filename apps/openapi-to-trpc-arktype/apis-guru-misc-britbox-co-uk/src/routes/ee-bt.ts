import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EeBtEligibilitySchema } from '../components'

const t = initTRPC.create()

export const eeBtRouter = t.router({
  getEeBtEligibility: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(EeBtEligibilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
