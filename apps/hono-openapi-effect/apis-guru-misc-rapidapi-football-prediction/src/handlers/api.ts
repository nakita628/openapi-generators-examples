import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v2/list-federations',
    describeRoute({
      description: 'Returns an array of all the available federations.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '0': { value: '{"data": ["UEFA", "OFC", "CAF", "CONCACAF", "CONMEBOL", "AFC"]}' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
            },
          },
          description: 'Static response, shows available federations.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/list-markets',
    describeRoute({
      description: 'Returns an array of all the supported prediction markets',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '0': {
                  value:
                    '{"data": {"all": ["over_25", "away_over_15", "away_over_05", "classic", "home_over_05", "home_over_15", "btts", "over_35"], "allowed_for_your_subscription": ["over_25", "away_over_15", "away_over_05", "classic", "home_over_05", "home_over_15", "btts", "over_35"]}}',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        all: Schema.optionalKey(Schema.Array(Schema.String)),
                        allowed_for_your_subscription: Schema.optionalKey(
                          Schema.Array(Schema.String),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Static response, shows available markets for the current subscription and all available markets in general.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/performance-stats',
    describeRoute({
      description: 'Returns predictions accuracy in the last 1, 7, 14, 30 days.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        accuracy: Schema.optionalKey(
                          Schema.Struct({
                            last_14_days: Schema.optionalKey(Schema.Number),
                            last_30_days: Schema.optionalKey(Schema.Number),
                            last_7_days: Schema.optionalKey(Schema.Number),
                            yesterday: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                        details: Schema.optionalKey(
                          Schema.Struct({
                            last_14_days: Schema.optionalKey(
                              Schema.Struct({
                                lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            last_30_days: Schema.optionalKey(
                              Schema.Struct({
                                lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            last_7_days: Schema.optionalKey(
                              Schema.Struct({
                                lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            yesterday: Schema.optionalKey(
                              Schema.Struct({
                                lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                          }),
                        ),
                        market: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Good request, returns object that contains accuracy and other datails about predictions.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/predictions',
    describeRoute({
      description:
        'This endpoint returns by default the next non-expired football predictions. URL parameters can be specified to show specific date in the past or future or to filter by federation and prediction market name.',
      responses: {
        '200': {
          description:
            'Good request, returns object that contains data array with all predictions.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/predictions/:id',
    describeRoute({
      description: 'Returns all predictions available for a match id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
                ),
              ),
            },
          },
          description:
            'Good request, returns object that contains all the predictions for a certain event.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ errors: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
