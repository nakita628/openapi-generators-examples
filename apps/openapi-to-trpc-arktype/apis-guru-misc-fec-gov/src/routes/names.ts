import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesAuditCandidates: t.procedure
    .input(type({ api_key: 'string', q: 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesAuditCommittees: t.procedure
    .input(type({ api_key: 'string', q: 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesCandidates: t.procedure.input(type({ api_key: 'string', q: 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNamesCommittees: t.procedure.input(type({ api_key: 'string', q: 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
