import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlayWPSchema, PregameWPSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsWp: t.procedure
    .input(type({ gameId: 'number.integer' }))
    .output(type(PlayWPSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWpPregame: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'seasonType?': 'string',
      }),
    )
    .output(type(PregameWPSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
