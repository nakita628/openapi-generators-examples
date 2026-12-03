import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const userMaxResultsRouter = t.router({
  getUserMaxResults: t.procedure
    .input(
      type({ 'nextToken?': 'string', maxResults: 'number.integer >= 1 & number.integer <= 100' }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
