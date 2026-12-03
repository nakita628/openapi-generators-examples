import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DailyStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCar: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'country?': "'us' | 'ca'",
        'car_type?': "'new' | 'used'",
        'ymm?': 'string',
        'ymmt?': 'string',
        'taxonomy_vin?': 'string',
        'vin?': 'string',
        'state?': 'string',
        'city_state?': 'string',
      }),
    )
    .output(DailyStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
