import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Boolean({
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
      toStandardSchemaV1(
        Type.Object({
          zip: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          timeframe: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          hours: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    avg_distance_km: Type.Optional(
                      Type.Number({
                        description:
                          'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
                      }),
                    ),
                    dispatch_from: Type.Optional(
                      Type.Array(DispatchLocationSchema, {
                        description:
                          'List of current sources of green energy (into requested location)',
                      }),
                    ),
                    dispatch_target: Type.Optional(
                      Type.Array(DispatchLocationSchema, {
                        description:
                          'List of current targets of green energy (out of requested location)',
                      }),
                    ),
                    postmix: Type.Optional(
                      Type.Object(
                        {},
                        { description: 'Green Energy Mix after dispatch of given city' },
                      ),
                    ),
                    premix: Type.Optional(
                      Type.Object(
                        {},
                        { description: 'Green Energy Mix prior to dispatch of given city' },
                      ),
                    ),
                    timeframe: Type.Optional(
                      Type.Object(
                        {
                          end: Type.Optional(
                            Type.Integer({
                              description:
                                'Ending time of window evaluated for this request/dispatches.',
                            }),
                          ),
                          start: Type.Optional(
                            Type.Integer({
                              description:
                                'Starting time of window evaluated in order to get dispatches',
                            }),
                          ),
                        },
                        { description: 'Evaluated timeframe for this request' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({ zip: Type.Optional(Type.String()), key: Type.Optional(Type.String()) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(MarketDataSchema, {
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
    validator('query', toStandardSchemaV1(Type.Object({ zip: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    forecast: Type.Optional(
                      Type.Array(ForecastItemSchema, {
                        description: 'Prediction for the upcomming hours',
                      }),
                    ),
                    location: Type.Optional(
                      Type.Object(
                        {
                          city: Type.Optional(
                            Type.String({ description: 'Pretty Print city name' }),
                          ),
                          zip: Type.Optional(
                            Type.String({ description: 'Zipcode (Postleitzahl)' }),
                          ),
                        },
                        { description: 'Standarized location info sourced for prediction' },
                      ),
                    ),
                    matrix: Type.Optional(
                      Type.Object(
                        {
                          h0: Type.Optional(
                            Type.Object(
                              {
                                avg_1: Type.Optional(
                                  Type.String({ description: 'device should run in 1 hour' }),
                                ),
                                avg_2: Type.Optional(
                                  Type.String({ description: 'device should run in 2 hours' }),
                                ),
                                avg_3: Type.Optional(
                                  Type.String({ description: 'device should run in 3 hour' }),
                                ),
                              },
                              { description: 'Indicates number of hours a device should run' },
                            ),
                          ),
                        },
                        { description: 'Device switching recommendation.' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({ zip: Type.Optional(Type.String()), key: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
