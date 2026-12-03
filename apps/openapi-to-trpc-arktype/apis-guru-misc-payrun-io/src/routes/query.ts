import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuerySchema } from '../components'

const t = initTRPC.create()

export const QueryRouter = t.router({
  postQuery: t.procedure
    .input(QuerySchema)
    .output(type('File'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
