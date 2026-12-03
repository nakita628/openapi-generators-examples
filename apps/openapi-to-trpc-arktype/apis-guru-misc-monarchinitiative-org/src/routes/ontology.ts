import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologySharedSubjectObject: t.procedure
    .input(type({ subject: 'string', object: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologySubsetId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermIdGraph: t.procedure
    .input(
      type({
        id: 'string',
        'graph_type?':
          "'topology_graph' | 'regulates_transitivity_graph' | 'neighborhood_graph' | 'neighborhood_limited_graph'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubgraph: t.procedure
    .input(
      type({
        id: 'string',
        'cnode?': 'string[]',
        'include_ancestors?': 'boolean',
        'include_descendants?': 'boolean',
        'relation?': 'string[]',
        'include_meta?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermIdSubsets: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
