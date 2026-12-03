import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const dataHandler = new Hono()
  .get(
    '/data/v1/availability/',
    describeRoute({
      description: '',
      operationId: 'Find all available data for some entities',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    topics: {
                      demographics: {
                        datasets: {
                          population: {
                            constraints: ['year'],
                            description: '',
                            domain: 'odn.data.socrata.com',
                            fxf: '9jg8-ki9x',
                            id: 'demographics.population',
                            name: 'Population',
                            searchTerms: [
                              'population',
                              'household',
                              'demographics',
                              'ethnicity',
                              'minority',
                            ],
                            sources: [
                              {
                                name: 'U.S. Census American Community Survey',
                                url: 'https://www.census.gov/programs-surveys/acs/',
                              },
                            ],
                            url: 'https://odn.data.socrata.com/resource/9jg8-ki9x.json',
                            variables: {
                              change: {
                                description: 'Percent change from the previous year',
                                id: 'demographics.population.change',
                                name: 'Population Change',
                              },
                              count: {
                                id: 'demographics.population.count',
                                name: 'Population Count',
                              },
                            },
                          },
                        },
                        id: 'demographics',
                        name: 'Demographics',
                      },
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Find all available data for some entities',
      tags: [],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entity_id: Schema.String, app_token: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/constraint/:variable',
    describeRoute({
      description: '',
      operationId: 'Get constraint permutations for entities',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    permutations: [
                      { constraint_value: '2009' },
                      { constraint_value: '2010' },
                      { constraint_value: '2011' },
                      { constraint_value: '2012' },
                      { constraint_value: '2013' },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get constraint permutations for entities',
      tags: [],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variable: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String,
          constraint: Schema.String,
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/map/new',
    describeRoute({
      description: '',
      operationId: 'Create a map',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bounds: [
                      [40.712, -74.227],
                      [40.774, -74.125],
                    ],
                    session_id: 'rhzpyxdvq56cc9cbg3ssb57b9',
                    summary_statistics: {
                      names: ['minimum', 'average', 'maximum'],
                      values: [570134, 6061914.615384615, 37659181],
                      values_formatted: ['570,134', '6,061,914', '37,659,181'],
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a map',
      tags: [],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable: Schema.String,
          entity_id: Schema.String,
          constraint: Schema.optionalKey(Schema.String),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/values',
    describeRoute({
      description: '',
      operationId: 'Get values for variables',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      ['year', '0100000US', 'forecast', '0400000US53', 'forecast'],
                      [2009, 301461533, false, 6465755, false],
                      [2010, 303965272, false, 6561297, false],
                      [2011, 306603772, false, 6652845, false],
                      [2012, 309138711, false, 6738714, false],
                      [2013, 311536594, false, 6819579, false],
                      [2014, 314055359.25, true, 6908035, true],
                      [2015, 316574124.5, true, 6996491, true],
                      [2016, 319092889.75, true, 7084947, true],
                    ],
                    forecast_info: {
                      algorithm_name: 'linear',
                      algorithm_url:
                        'https://en.wikipedia.org/wiki/Extrapolation#Linear_extrapolation',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get values for variables',
      tags: [],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable: Schema.String,
          entity_id: Schema.optionalKey(Schema.String),
          forecast: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          describe: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          format: Schema.optionalKey(Schema.Literal('google')),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
