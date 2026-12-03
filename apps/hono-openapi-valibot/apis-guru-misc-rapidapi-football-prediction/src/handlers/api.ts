import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              schema: resolver(v.partial(v.object({ data: v.array(v.string()) }))),
            },
          },
          description: 'Static response, shows available federations.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ errors: v.object({}) }))) },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-rapidapi-key': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        all: v.array(v.string()),
                        allowed_for_your_subscription: v.array(v.string()),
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
            'application/json': { schema: resolver(v.partial(v.object({ errors: v.object({}) }))) },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-rapidapi-key': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        accuracy: v.partial(
                          v.object({
                            last_14_days: v.number(),
                            last_30_days: v.number(),
                            last_7_days: v.number(),
                            yesterday: v.number(),
                          }),
                        ),
                        details: v.partial(
                          v.object({
                            last_14_days: v.partial(
                              v.object({
                                lost: v.pipe(v.number(), v.integer()),
                                pending: v.pipe(v.number(), v.integer()),
                                postponed: v.pipe(v.number(), v.integer()),
                                total: v.pipe(v.number(), v.integer()),
                                won: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            last_30_days: v.partial(
                              v.object({
                                lost: v.pipe(v.number(), v.integer()),
                                pending: v.pipe(v.number(), v.integer()),
                                postponed: v.pipe(v.number(), v.integer()),
                                total: v.pipe(v.number(), v.integer()),
                                won: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            last_7_days: v.partial(
                              v.object({
                                lost: v.pipe(v.number(), v.integer()),
                                pending: v.pipe(v.number(), v.integer()),
                                postponed: v.pipe(v.number(), v.integer()),
                                total: v.pipe(v.number(), v.integer()),
                                won: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            yesterday: v.partial(
                              v.object({
                                lost: v.pipe(v.number(), v.integer()),
                                pending: v.pipe(v.number(), v.integer()),
                                postponed: v.pipe(v.number(), v.integer()),
                                total: v.pipe(v.number(), v.integer()),
                                won: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          }),
                        ),
                        market: v.string(),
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
            'application/json': { schema: resolver(v.partial(v.object({ errors: v.object({}) }))) },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-rapidapi-key': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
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
            'application/json': { schema: resolver(v.partial(v.object({ errors: v.object({}) }))) },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-rapidapi-key': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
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
              schema: resolver(v.partial(v.object({ data: v.array(v.object({})) }))),
            },
          },
          description:
            'Good request, returns object that contains all the predictions for a certain event.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ errors: v.object({}) }))) },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
