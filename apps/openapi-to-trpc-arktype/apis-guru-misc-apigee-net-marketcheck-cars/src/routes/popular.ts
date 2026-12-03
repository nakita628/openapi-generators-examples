import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PopularCarsSchema } from '../components'

const t = initTRPC.create()

export const popularRouter = t.router({
  getPopularCars: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'state?': 'string',
        'city_state?': 'string',
        car_type: "'new' | 'used'",
        'country?': "'us' | 'ca' | 'US' | 'CA'",
      }),
    )
    .output(PopularCarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
