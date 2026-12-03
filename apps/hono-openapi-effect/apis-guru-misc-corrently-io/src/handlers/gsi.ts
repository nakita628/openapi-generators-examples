import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'true if device should be turned on now. false if not.',
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          timeframe: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          hours: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    avg_distance_km: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
                      }),
                    ),
                    dispatch_from: Schema.optionalKey(
                      Schema.Array(DispatchLocationSchema).annotate({
                        description:
                          'List of current sources of green energy (into requested location)',
                      }),
                    ),
                    dispatch_target: Schema.optionalKey(
                      Schema.Array(DispatchLocationSchema).annotate({
                        description:
                          'List of current targets of green energy (out of requested location)',
                      }),
                    ),
                    postmix: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'Green Energy Mix after dispatch of given city',
                      }),
                    ),
                    premix: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'Green Energy Mix prior to dispatch of given city',
                      }),
                    ),
                    timeframe: Schema.optionalKey(
                      Schema.Struct({
                        end: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Ending time of window evaluated for this request/dispatches.',
                          }),
                        ),
                        start: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Starting time of window evaluated in order to get dispatches',
                          }),
                        ),
                      }).annotate({ description: 'Evaluated timeframe for this request' }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(MarketDataSchema).annotate({
                        description: 'Energyprice for the upcomming hours',
                      }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ zip: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    forecast: Schema.optionalKey(
                      Schema.Array(ForecastItemSchema).annotate({
                        description: 'Prediction for the upcomming hours',
                      }),
                    ),
                    location: Schema.optionalKey(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Pretty Print city name' }),
                        ),
                        zip: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Zipcode (Postleitzahl)' }),
                        ),
                      }).annotate({
                        description: 'Standarized location info sourced for prediction',
                      }),
                    ),
                    matrix: Schema.optionalKey(
                      Schema.Struct({
                        h0: Schema.optionalKey(
                          Schema.Struct({
                            avg_1: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'device should run in 1 hour',
                              }),
                            ),
                            avg_2: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'device should run in 2 hours',
                              }),
                            ),
                            avg_3: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'device should run in 3 hour',
                              }),
                            ),
                          }).annotate({
                            description: 'Indicates number of hours a device should run',
                          }),
                        ),
                      }).annotate({ description: 'Device switching recommendation.' }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
