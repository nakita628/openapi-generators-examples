import { t, type UnwrapSchema } from 'elysia'
import {
  DispatchLocationSchema,
  ForecastItemSchema,
  MarketDataSchema,
} from '../../components/schemas'

export const GsiModel = {
  gsiBesthourQuery: t.Object({
    zip: t.Optional(t.String()),
    key: t.Optional(t.String()),
    timeframe: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    hours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  gsiBesthourResponse200: t.Boolean({
    description: 'true if device should be turned on now. false if not.',
  }),
  gsiDispatchQuery: t.Object({ zip: t.Optional(t.String()), key: t.Optional(t.String()) }),
  gsiDispatchResponse200: t.Object({
    avg_distance_km: t.Optional(
      t.Number({
        description:
          'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
      }),
    ),
    dispatch_from: t.Optional(
      t.Array(DispatchLocationSchema, {
        description: 'List of current sources of green energy (into requested location)',
      }),
    ),
    dispatch_target: t.Optional(
      t.Array(DispatchLocationSchema, {
        description: 'List of current targets of green energy (out of requested location)',
      }),
    ),
    postmix: t.Optional(
      t.Object({}, { description: 'Green Energy Mix after dispatch of given city' }),
    ),
    premix: t.Optional(
      t.Object({}, { description: 'Green Energy Mix prior to dispatch of given city' }),
    ),
    timeframe: t.Optional(
      t.Object(
        {
          end: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Ending time of window evaluated for this request/dispatches.',
            }),
          ),
          start: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Starting time of window evaluated in order to get dispatches',
            }),
          ),
        },
        { description: 'Evaluated timeframe for this request' },
      ),
    ),
  }),
  gsiMarketdataQuery: t.Object({ zip: t.Optional(t.String()) }),
  gsiMarketdataResponse200: t.Object({
    data: t.Optional(
      t.Array(MarketDataSchema, { description: 'Energyprice for the upcomming hours' }),
    ),
  }),
  gsiPredictionQuery: t.Object({ zip: t.Optional(t.String()), key: t.Optional(t.String()) }),
  gsiPredictionResponse200: t.Object({
    forecast: t.Optional(
      t.Array(ForecastItemSchema, { description: 'Prediction for the upcomming hours' }),
    ),
    location: t.Optional(
      t.Object(
        {
          city: t.Optional(t.String({ description: 'Pretty Print city name' })),
          zip: t.Optional(t.String({ description: 'Zipcode (Postleitzahl)' })),
        },
        { description: 'Standarized location info sourced for prediction' },
      ),
    ),
    matrix: t.Optional(
      t.Object(
        {
          h0: t.Optional(
            t.Object(
              {
                avg_1: t.Optional(t.String({ description: 'device should run in 1 hour' })),
                avg_2: t.Optional(t.String({ description: 'device should run in 2 hours' })),
                avg_3: t.Optional(t.String({ description: 'device should run in 3 hour' })),
              },
              { description: 'Indicates number of hours a device should run' },
            ),
          ),
        },
        { description: 'Device switching recommendation.' },
      ),
    ),
  }),
} as const

export type GsiModel = { [k in keyof typeof GsiModel]: UnwrapSchema<(typeof GsiModel)[k]> }
