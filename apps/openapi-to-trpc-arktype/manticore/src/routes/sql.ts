import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SqlResponseSchema } from '../components'

const t = initTRPC.create()

export const sqlRouter = t.router({
  postSql: t.procedure
    .input(type({ 'raw_response?': 'boolean' }))
    .output(SqlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
