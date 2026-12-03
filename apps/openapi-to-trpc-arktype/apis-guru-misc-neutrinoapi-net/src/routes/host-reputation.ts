import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HostReputationResponseSchema } from '../components'

const t = initTRPC.create()

export const hostReputationRouter = t.router({
  getHostReputation: t.procedure
    .input(
      type({
        host: 'string',
        'list-rating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'zones?': 'string',
      }),
    )
    .output(HostReputationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
