import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JournalsSchema } from '../components'

const t = initTRPC.create()

export const JournalsRouter = t.router({
  getJournals: t.procedure
    .input(type({ 'offset?': 'number.integer', 'paymentsOnly?': 'boolean' }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalID: t.procedure
    .input(type({ JournalID: 'string.uuid' }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalNumber: t.procedure
    .input(type({ JournalNumber: 'number.integer' }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
