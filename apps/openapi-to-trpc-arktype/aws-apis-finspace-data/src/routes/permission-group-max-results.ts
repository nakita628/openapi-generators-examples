import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPermissionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const permissionGroupMaxResultsRouter = t.router({
  getPermissionGroupMaxResults: t.procedure
    .input(
      type({ 'nextToken?': 'string', maxResults: 'number.integer >= 1 & number.integer <= 100' }),
    )
    .output(ListPermissionGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
