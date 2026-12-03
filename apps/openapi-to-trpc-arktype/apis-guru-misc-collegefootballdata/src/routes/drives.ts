import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DriveSchema } from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
    .input(
      type({
        'seasonType?': 'string',
        year: 'number.integer >= 2001',
        'week?': 'number.integer >= 1 & number.integer <= 16',
        'team?': 'string',
        'offense?': 'string',
        'defense?': 'string',
        'conference?': 'string',
        'offenseConference?': 'string',
        'defenseConference?': 'string',
        'classification?': 'string',
      }),
    )
    .output(type(DriveSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
