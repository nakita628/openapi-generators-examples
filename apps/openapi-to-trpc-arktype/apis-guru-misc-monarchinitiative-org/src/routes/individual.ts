import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const individualRouter = t.router({
  getIndividualPedigreeId: t.procedure
    .input(type({ id: 'string' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualId: t.procedure
    .input(type({ id: 'string' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
