import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventRecordSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'company?': 'string',
        'site?': 'string',
        'deal?': 'string',
        'type?': "'all' | 'clicks' | 'contacts'",
        'nexttoken?': 'string',
        'queryexecutionid?': 'string',
      }),
    )
    .output(type(EventRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
