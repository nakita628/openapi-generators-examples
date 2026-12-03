import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

const t = initTRPC.create()

export const gsiRouter = t.router({
  getGsiBestHour: t.procedure
    .input(
      type({
        'zip?': 'string',
        'key?': 'string',
        'timeframe?': 'number.integer',
        'hours?': 'number.integer',
      }),
    )
    .output(type('boolean').describe('true if device should be turned on now. false if not.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiDispatch: t.procedure
    .input(type({ 'zip?': 'string', 'key?': 'string' }))
    .output(
      type({
        'avg_distance_km?': type('number').describe(
          'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
        ),
        'dispatch_from?': type(DispatchLocationSchema)
          .array()
          .describe('List of current sources of green energy (into requested location)'),
        'dispatch_target?': type(DispatchLocationSchema)
          .array()
          .describe('List of current targets of green energy (out of requested location)'),
        'postmix?': type({}).describe('Green Energy Mix after dispatch of given city'),
        'premix?': type({}).describe('Green Energy Mix prior to dispatch of given city'),
        'timeframe?': type({
          'end?': type('number.integer').describe(
            'Ending time of window evaluated for this request/dispatches.',
          ),
          'start?': type('number.integer').describe(
            'Starting time of window evaluated in order to get dispatches',
          ),
        }).describe('Evaluated timeframe for this request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiMarketdata: t.procedure
    .input(type({ 'zip?': 'string' }))
    .output(
      type({
        'data?': type(MarketDataSchema).array().describe('Energyprice for the upcomming hours'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiPrediction: t.procedure
    .input(type({ 'zip?': 'string', 'key?': 'string' }))
    .output(
      type({
        'forecast?': type(ForecastItemSchema)
          .array()
          .describe('Prediction for the upcomming hours'),
        'location?': type({
          'city?': type('string').describe('Pretty Print city name'),
          'zip?': type('string').describe('Zipcode (Postleitzahl)'),
        }).describe('Standarized location info sourced for prediction'),
        'matrix?': type({
          'h0?': type({
            'avg_1?': type('string').describe('device should run in 1 hour'),
            'avg_2?': type('string').describe('device should run in 2 hours'),
            'avg_3?': type('string').describe('device should run in 3 hour'),
          }).describe('Indicates number of hours a device should run'),
        }).describe('Device switching recommendation.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
