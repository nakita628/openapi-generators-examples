import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const wimRouter = t.router({
  getWimStatus: t.procedure
    .input(type({ 'vid?': 'string' }))
    .output(
      type({
        'wim_started?': type('number.integer').describe('Starting time of process'),
        'wim_status?': type('string').describe('Latest Status'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
