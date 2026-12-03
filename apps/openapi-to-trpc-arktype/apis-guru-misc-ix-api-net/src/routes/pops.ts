import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PointOfPresenceSchema } from '../components'

const t = initTRPC.create()

export const popsRouter = t.router({
  getPops: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'facility?': 'string',
        'metro_area_network?': 'string',
        'capability_media_type?': 'string',
        'capability_speed?': 'number.integer',
        'capability_speed__lt?': 'number.integer',
        'capability_speed__lte?': 'number.integer',
        'capability_speed__gt?': 'number.integer',
        'capability_speed__gte?': 'number.integer',
      }),
    )
    .output(type(PointOfPresenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPopsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(PointOfPresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
