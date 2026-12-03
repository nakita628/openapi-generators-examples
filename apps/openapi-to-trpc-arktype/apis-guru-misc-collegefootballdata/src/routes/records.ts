import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamRecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecords: t.procedure
    .input(type({ 'year?': 'number.integer >= 1869', 'team?': 'string', 'conference?': 'string' }))
    .output(type(TeamRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
