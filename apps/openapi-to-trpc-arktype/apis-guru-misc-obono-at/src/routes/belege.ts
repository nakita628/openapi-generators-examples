import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BelegSchema } from '../components'

const t = initTRPC.create()

export const belegeRouter = t.router({
  getBelegeBelegUuid: t.procedure
    .input(type({ belegUuid: 'string' }))
    .output(BelegSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
