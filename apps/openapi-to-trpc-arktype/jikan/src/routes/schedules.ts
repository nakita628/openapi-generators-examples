import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SchedulesSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      type({
        'filter?':
          "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' | 'unknown' | 'other'",
        'kids?': "'true' | 'false'",
        'sfw?': "'true' | 'false'",
        'unapproved?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(SchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
