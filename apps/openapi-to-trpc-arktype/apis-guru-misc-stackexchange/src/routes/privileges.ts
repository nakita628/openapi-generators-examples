import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const privilegesRouter = t.router({
  getPrivileges: t.procedure
    .input(
      type({
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
