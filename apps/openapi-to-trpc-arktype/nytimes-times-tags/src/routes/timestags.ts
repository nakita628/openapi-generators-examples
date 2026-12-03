import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const timestagsRouter = t.router({
  getTimestags: t.procedure
    .input(
      type({
        query: 'string',
        'filter?': "'Des' | 'Geo' | 'Org' | 'Per'",
        'max?': 'number.integer',
      }),
    )
    .output(type('string[][]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
