import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(Type.String())) })),
              ),
            },
          },
          description: 'Static response, shows available federations.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.Optional(Type.String({ format: 'uuid' })) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        all: Type.Optional(Type.Array(Type.String())),
                        allowed_for_your_subscription: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.Optional(Type.String({ format: 'uuid' })) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        accuracy: Type.Optional(
                          Type.Object({
                            last_14_days: Type.Optional(Type.Number()),
                            last_30_days: Type.Optional(Type.Number()),
                            last_7_days: Type.Optional(Type.Number()),
                            yesterday: Type.Optional(Type.Number()),
                          }),
                        ),
                        details: Type.Optional(
                          Type.Object({
                            last_14_days: Type.Optional(
                              Type.Object({
                                lost: Type.Optional(Type.Integer()),
                                pending: Type.Optional(Type.Integer()),
                                postponed: Type.Optional(Type.Integer()),
                                total: Type.Optional(Type.Integer()),
                                won: Type.Optional(Type.Integer()),
                              }),
                            ),
                            last_30_days: Type.Optional(
                              Type.Object({
                                lost: Type.Optional(Type.Integer()),
                                pending: Type.Optional(Type.Integer()),
                                postponed: Type.Optional(Type.Integer()),
                                total: Type.Optional(Type.Integer()),
                                won: Type.Optional(Type.Integer()),
                              }),
                            ),
                            last_7_days: Type.Optional(
                              Type.Object({
                                lost: Type.Optional(Type.Integer()),
                                pending: Type.Optional(Type.Integer()),
                                postponed: Type.Optional(Type.Integer()),
                                total: Type.Optional(Type.Integer()),
                                won: Type.Optional(Type.Integer()),
                              }),
                            ),
                            yesterday: Type.Optional(
                              Type.Object({
                                lost: Type.Optional(Type.Integer()),
                                pending: Type.Optional(Type.Integer()),
                                postponed: Type.Optional(Type.Integer()),
                                total: Type.Optional(Type.Integer()),
                                won: Type.Optional(Type.Integer()),
                              }),
                            ),
                          }),
                        ),
                        market: Type.Optional(Type.String()),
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
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.Optional(Type.String({ format: 'uuid' })) }),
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
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.Optional(Type.String({ format: 'uuid' })) }),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(Type.Object({}))) }),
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
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
