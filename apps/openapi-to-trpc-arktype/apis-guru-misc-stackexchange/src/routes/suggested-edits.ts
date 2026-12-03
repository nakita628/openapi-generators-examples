import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const suggestedEditsRouter = t.router({
  getSuggestedEdits: t.procedure
    .input(
      type({
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'creation' | 'approval' | 'rejection'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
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
  getSuggestedEditsIds: t.procedure
    .input(
      type({
        ids: 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'creation' | 'approval' | 'rejection'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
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
