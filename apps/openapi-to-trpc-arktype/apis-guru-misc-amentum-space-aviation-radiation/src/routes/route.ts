import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRouteAmbientDose: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        'altitude?': 'number',
        'duration?': 'number',
        'initial_altitude?': 'number',
        'cruising_altitudes?': 'number[]',
        'climb_times?': 'number[]',
        'cruising_times?': 'number[]',
        'descent_time?': 'number',
        'final_altitude?': 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
      }),
    )
    .output(
      type({
        'dose?': type({
          'date?': 'string',
          'destination?': 'string',
          'origin?': 'string',
          'units?': 'string',
          'value?': 'number',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteEffectiveDose: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        'altitude?': 'number',
        'duration?': 'number',
        'initial_altitude?': 'number',
        'cruising_altitudes?': 'number[]',
        'climb_times?': 'number[]',
        'cruising_times?': 'number[]',
        'descent_time?': 'number',
        'final_altitude?': 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
      }),
    )
    .output(
      type({
        'dose?': type({
          'date?': 'string',
          'destination?': 'string',
          'origin?': 'string',
          'units?': 'string',
          'value?': 'number',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
