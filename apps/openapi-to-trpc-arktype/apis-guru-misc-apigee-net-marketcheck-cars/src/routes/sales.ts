import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SalesSchema } from '../components'

const t = initTRPC.create()

export const salesRouter = t.router({
  getSalesCar: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'car_type?': "'new' | 'used'",
        'make?': 'string',
        'mm?': 'string',
        'ymm?': 'string',
        'ymmt?': 'string',
        'taxonomy_vin?': 'string',
        'state?': 'string',
        'city_state?': 'string',
        'vin?': 'string',
        'country?': "'us' | 'ca' | 'US' | 'CA'",
      }),
    )
    .output(SalesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
