import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(
      type({
        'state?': 'string',
        'id?': 'number.integer',
        'weboob_id?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
