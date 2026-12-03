import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationResultsSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const evidenceRouter = t.router({
  getEvidenceGraphId: t.procedure
    .input(type({ id: 'string' }))
    .output(type(GraphSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvidenceGraphIdTable: t.procedure
    .input(type({ id: 'string', 'is_publication?': 'boolean' }))
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
