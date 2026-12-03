import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
} from '../components'

const t = initTRPC.create()

export const astronomicalObjectRouter = t.router({
  getAstronomicalObject: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(AstronomicalObjectFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAstronomicalObjectSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(AstronomicalObjectBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAstronomicalObjectSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(AstronomicalObjectBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
