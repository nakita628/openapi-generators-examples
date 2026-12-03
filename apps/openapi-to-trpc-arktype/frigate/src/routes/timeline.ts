import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimeline: t.procedure
    .input(type({ 'camera?': 'string', 'limit?': 'number.integer', 'source_id?': 'string | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineHourly: t.procedure
    .input(
      type({
        'cameras?': 'string | null',
        'labels?': 'string | null',
        'after?': 'number | null',
        'before?': 'number | null',
        'limit?': 'number.integer | null',
        'timezone?': 'string | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
