import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CoachSchema } from '../components'

const t = initTRPC.create()

export const coachesRouter = t.router({
  getCoaches: t.procedure
    .input(
      type({
        'firstName?': 'string',
        'lastName?': 'string',
        'team?': 'string',
        'year?': 'number.integer >= 1869',
        'minYear?': 'number.integer >= 1869',
        'maxYear?': 'number.integer >= 1869',
      }),
    )
    .output(type(CoachSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
