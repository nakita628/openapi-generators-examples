import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.pipe(
                  v.boolean(),
                  v.description('true if device should be turned on now. false if not.'),
                ),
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
      v.partial(
        v.object({
          zip: v.string(),
          key: v.string(),
          timeframe: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          hours: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    avg_distance_km: v.pipe(
                      v.number(),
                      v.description(
                        'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
                      ),
                    ),
                    dispatch_from: v.pipe(
                      v.array(DispatchLocationSchema),
                      v.description(
                        'List of current sources of green energy (into requested location)',
                      ),
                    ),
                    dispatch_target: v.pipe(
                      v.array(DispatchLocationSchema),
                      v.description(
                        'List of current targets of green energy (out of requested location)',
                      ),
                    ),
                    postmix: v.pipe(
                      v.object({}),
                      v.description('Green Energy Mix after dispatch of given city'),
                    ),
                    premix: v.pipe(
                      v.object({}),
                      v.description('Green Energy Mix prior to dispatch of given city'),
                    ),
                    timeframe: v.pipe(
                      v.partial(
                        v.object({
                          end: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Ending time of window evaluated for this request/dispatches.',
                            ),
                          ),
                          start: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Starting time of window evaluated in order to get dispatches',
                            ),
                          ),
                        }),
                      ),
                      v.description('Evaluated timeframe for this request'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Dispatch (Green Energy Distribution Schedule)',
      tags: ['GreenPowerIndex (GrünstromIndex)', 'Dispatch (Green Energy Distribution API)'],
    }),
    validator('query', v.partial(v.object({ zip: v.string(), key: v.string() }))),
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
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.array(MarketDataSchema),
                      v.description('Energyprice for the upcomming hours'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Marketdata',
      tags: ['GreenPowerIndex (GrünstromIndex)'],
    }),
    validator('query', v.partial(v.object({ zip: v.string() }))),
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
                v.partial(
                  v.object({
                    forecast: v.pipe(
                      v.array(ForecastItemSchema),
                      v.description('Prediction for the upcomming hours'),
                    ),
                    location: v.pipe(
                      v.partial(
                        v.object({
                          city: v.pipe(v.string(), v.description('Pretty Print city name')),
                          zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl)')),
                        }),
                      ),
                      v.description('Standarized location info sourced for prediction'),
                    ),
                    matrix: v.pipe(
                      v.partial(
                        v.object({
                          h0: v.pipe(
                            v.partial(
                              v.object({
                                avg_1: v.pipe(
                                  v.string(),
                                  v.description('device should run in 1 hour'),
                                ),
                                avg_2: v.pipe(
                                  v.string(),
                                  v.description('device should run in 2 hours'),
                                ),
                                avg_3: v.pipe(
                                  v.string(),
                                  v.description('device should run in 3 hour'),
                                ),
                              }),
                            ),
                            v.description('Indicates number of hours a device should run'),
                          ),
                        }),
                      ),
                      v.description('Device switching recommendation.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Prediction',
      tags: ['GreenPowerIndex (GrünstromIndex)'],
    }),
    validator('query', v.partial(v.object({ zip: v.string(), key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
