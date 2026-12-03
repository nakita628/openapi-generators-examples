import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NearbyResponseSchema } from '../components'

const t = initTRPC.create()

export const nearbyRouter = t.router({
  getNearby: t.procedure
    .input(
      type({
        'street_address?': 'string',
        'city?': 'string',
        'state?': 'string',
        'zip?': type('string').describe('##### or #####-####'),
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lng?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'drive_time?': '10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90',
        'services[]?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(NearbyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
