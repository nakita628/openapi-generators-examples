import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSatelliteResponseSchema, ListSatellitesResponseSchema } from '../components'

const t = initTRPC.create()

export const satelliteRouter = t.router({
  getSatelliteSatelliteId: t.procedure
    .input(
      type({
        satelliteId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetSatelliteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSatellite: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListSatellitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
