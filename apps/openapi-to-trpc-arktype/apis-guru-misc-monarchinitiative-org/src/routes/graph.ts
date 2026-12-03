import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BioObjectSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const graphRouter = t.router({
  getGraphEdgesFromId: t.procedure
    .input(
      type({
        id: 'string',
        'depth?': 'number.integer',
        'direction?': "'INCOMING' | 'OUTGOING' | 'BOTH'",
        'relationship_type?': 'string[]',
        'entail?': 'boolean',
        'graph?': "'data' | 'ontology'",
      }),
    )
    .output(type(GraphSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGraphNodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(type(BioObjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
