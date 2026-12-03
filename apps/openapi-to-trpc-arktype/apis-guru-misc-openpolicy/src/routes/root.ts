import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QueryInputSchemaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(type({ 'pretty?': 'boolean', body: QueryInputSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
