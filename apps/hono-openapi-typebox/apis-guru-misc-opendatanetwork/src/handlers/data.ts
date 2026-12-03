import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      toStandardSchemaV1(
        Type.Object({ entity_id: Type.String(), app_token: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ variable: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entity_id: Type.String(),
          constraint: Type.String(),
          app_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({
          variable: Type.String(),
          entity_id: Type.String(),
          constraint: Type.Optional(Type.String()),
          app_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({
          variable: Type.String(),
          entity_id: Type.Optional(Type.String()),
          forecast: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          describe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          format: Type.Optional(Type.Literal('google')),
          app_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-app-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
