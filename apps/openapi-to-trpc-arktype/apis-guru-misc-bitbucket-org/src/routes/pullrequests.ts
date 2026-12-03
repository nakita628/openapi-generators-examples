import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginatedPullrequestsSchema } from '../components'

const t = initTRPC.create()

export const pullrequestsRouter = t.router({
  getPullrequestsSelectedUser: t.procedure
    .input(
      type({ selected_user: 'string', 'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'" }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
