import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

export const gsiHandler = new Hono()
  .get(
    '/gsi/bestHour',
    describeRoute({
      description:
        'Simple Wrapper around the GreenPowerIndex for easy integration into almost any SmartHome system that allows access to a JSON/REST Service This endpoint is designed to indicate if a device should be turned on or off. (Switch state).\n',
      operationId: 'gsiBesthour',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .boolean()
                  .meta({ description: 'true if device should be turned on now. false if not.' }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get best hour (with most regional green energy) in a given timeframe.',
      tags: ['GreenPowerIndex (GrünstromIndex)', 'SmartHome'],
    }),
    validator(
      'query',
      z.object({
        zip: z.string().exactOptional(),
        key: z.string().exactOptional(),
        timeframe: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/dispatch',
    describeRoute({
      description:
        'Dispatch of green energy has two aspects to consider:\n  - Availability of gerneration facility (depends on weather and installed capacity)\n  - Demand of energy\nUsing the green power index (GrünstromIndex) we have received a tool to automate distribution of energy in order to prevent redispatch situations. Doing this alows to opimize resource usage (tactical) and leverage data for investment planning (strategic).\n',
      operationId: 'gsiDispatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  avg_distance_km: z
                    .number()
                    .meta({
                      description:
                        'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
                    })
                    .exactOptional(),
                  dispatch_from: z
                    .array(DispatchLocationSchema)
                    .meta({
                      description:
                        'List of current sources of green energy (into requested location)',
                    })
                    .exactOptional(),
                  dispatch_target: z
                    .array(DispatchLocationSchema)
                    .meta({
                      description:
                        'List of current targets of green energy (out of requested location)',
                    })
                    .exactOptional(),
                  postmix: z
                    .object({})
                    .meta({ description: 'Green Energy Mix after dispatch of given city' })
                    .exactOptional(),
                  premix: z
                    .object({})
                    .meta({ description: 'Green Energy Mix prior to dispatch of given city' })
                    .exactOptional(),
                  timeframe: z
                    .object({
                      end: z
                        .int()
                        .meta({
                          description:
                            'Ending time of window evaluated for this request/dispatches.',
                        })
                        .exactOptional(),
                      start: z
                        .int()
                        .meta({
                          description:
                            'Starting time of window evaluated in order to get dispatches',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Evaluated timeframe for this request' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Dispatch (Green Energy Distribution Schedule)',
      tags: ['GreenPowerIndex (GrünstromIndex)', 'Dispatch (Green Energy Distribution API)'],
    }),
    validator(
      'query',
      z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/marketdata',
    describeRoute({
      description:
        'Compatible to awattar (https://api.awattar.de/v1/marketdata) API interface but data comes from GreenPowerIndex instead of EPEXSpot.\n',
      operationId: 'gsiMarketdata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z
                    .array(MarketDataSchema)
                    .meta({ description: 'Energyprice for the upcomming hours' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Marketdata',
      tags: ['GreenPowerIndex (GrünstromIndex)'],
    }),
    validator('query', z.object({ zip: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/prediction',
    describeRoute({
      description:
        'Retrieval the GreenPowerIndex (GrünstromIndex) for a given city (by zipcode) in Germany.\n',
      operationId: 'gsiPrediction',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  forecast: z
                    .array(ForecastItemSchema)
                    .meta({ description: 'Prediction for the upcomming hours' })
                    .exactOptional(),
                  location: z
                    .object({
                      city: z
                        .string()
                        .meta({ description: 'Pretty Print city name' })
                        .exactOptional(),
                      zip: z
                        .string()
                        .meta({ description: 'Zipcode (Postleitzahl)' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Standarized location info sourced for prediction' })
                    .exactOptional(),
                  matrix: z
                    .object({
                      h0: z
                        .object({
                          avg_1: z
                            .string()
                            .meta({ description: 'device should run in 1 hour' })
                            .exactOptional(),
                          avg_2: z
                            .string()
                            .meta({ description: 'device should run in 2 hours' })
                            .exactOptional(),
                          avg_3: z
                            .string()
                            .meta({ description: 'device should run in 3 hour' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Indicates number of hours a device should run' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Device switching recommendation.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Prediction',
      tags: ['GreenPowerIndex (GrünstromIndex)'],
    }),
    validator(
      'query',
      z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
