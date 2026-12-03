import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologyOntAccId: t.procedure.input(type({ accId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermAccId1AccId2: t.procedure
    .input(type({ accId1: 'string', accId2: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermAccId: t.procedure.input(type({ accId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
