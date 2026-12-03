import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IsochroneResponseSchema, VehicleProfileIdSchema } from '../components'

const t = initTRPC.create()

export const isochroneRouter = t.router({
  getIsochrone: t.procedure
    .input(
      type({
        point: 'string',
        'time_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'distance_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'vehicle?': VehicleProfileIdSchema,
        'buckets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reverse_flow?': 'boolean',
        'weighting?': "'fastest' | 'shortest'",
      }),
    )
    .output(IsochroneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
