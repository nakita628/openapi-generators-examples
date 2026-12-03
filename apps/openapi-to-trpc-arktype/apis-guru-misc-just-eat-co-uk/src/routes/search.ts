import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AutoCompleteSearchResponseSchema, RestaurantSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAutocompleteTenant: t.procedure
    .input(
      type({
        tenant: 'string',
        searchTerm: 'string',
        latlong: type('number[]').and(type('unknown[] == 2')),
        'limit?': 'number',
      }),
    )
    .output(AutoCompleteSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchRestaurantsTenant: t.procedure
    .input(
      type({
        tenant: 'string',
        searchTerm: 'string',
        latlong: type('number[]').and(type('unknown[] == 2')),
        'limit?': 'number',
      }),
    )
    .output(RestaurantSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
