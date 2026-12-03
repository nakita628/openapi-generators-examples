import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SolrResponseSchema } from '../components'

const t = initTRPC.create()

export const selectRouter = t.router({
  getSelect: t.procedure
    .input(
      type({
        'q?': 'string',
        'fq?': 'string',
        'fl?': 'string',
        'start?': 'number.integer',
        'rows?': 'number.integer',
        'wt?': "'json' | 'xml' | 'csv'",
      }),
    )
    .output(SolrResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelect: t.procedure
    .input(
      type({
        'wt?': "'json' | 'xml'",
        'facet?': type({}),
        'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
      }),
    )
    .output(SolrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
