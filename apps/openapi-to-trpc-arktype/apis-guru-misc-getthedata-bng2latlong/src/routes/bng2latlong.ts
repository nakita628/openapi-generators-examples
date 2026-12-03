import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const bng2latlongRouter = t.router({
  getBng2latlongEastingNorthing: t.procedure
    .input(type({ easting: 'number.integer', northing: 'number.integer' }))
    .output(
      type({
        'easting?': 'number.integer',
        'error?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'northing?': 'number.integer',
        'status?': "'ok' | 'error'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
