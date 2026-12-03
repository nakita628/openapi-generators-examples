import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const identifierRouter = t.router({
  getIdentifierMapperSourceTarget: t.procedure
    .input(type({ source: 'string', target: 'string' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentifierPrefixes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesContractUri: t.procedure.input(type({ uri: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesExpandId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
