import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GeocodeReverseResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeReverseRouter = t.router({
  getGeocodeReverse: t.procedure
    .input(
      type({
        latitude: 'string',
        longitude: 'string',
        'language-code?': 'string',
        'zoom?': 'string',
      }),
    )
    .output(GeocodeReverseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
