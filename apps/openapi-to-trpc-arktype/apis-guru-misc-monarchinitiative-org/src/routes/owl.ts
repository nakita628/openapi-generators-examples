import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const owlRouter = t.router({
  getOwlOntologyDlqueryQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwlOntologySparqlQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
