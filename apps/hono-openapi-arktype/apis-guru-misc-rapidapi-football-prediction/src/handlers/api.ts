import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              schema: resolver(type({ 'data?': 'string[]' })),
            },
          },
          description: 'Static response, shows available federations.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(type({ 'errors?': type({}) })) } },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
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
                type({
                  'data?': type({
                    'all?': 'string[]',
                    'allowed_for_your_subscription?': 'string[]',
                  }),
                }),
              ),
            },
          },
          description:
            'Static response, shows available markets for the current subscription and all available markets in general.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(type({ 'errors?': type({}) })) } },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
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
                type({
                  'data?': type({
                    'accuracy?': type({
                      'last_14_days?': 'number',
                      'last_30_days?': 'number',
                      'last_7_days?': 'number',
                      'yesterday?': 'number',
                    }),
                    'details?': type({
                      'last_14_days?': type({
                        'lost?': 'number.integer',
                        'pending?': 'number.integer',
                        'postponed?': 'number.integer',
                        'total?': 'number.integer',
                        'won?': 'number.integer',
                      }),
                      'last_30_days?': type({
                        'lost?': 'number.integer',
                        'pending?': 'number.integer',
                        'postponed?': 'number.integer',
                        'total?': 'number.integer',
                        'won?': 'number.integer',
                      }),
                      'last_7_days?': type({
                        'lost?': 'number.integer',
                        'pending?': 'number.integer',
                        'postponed?': 'number.integer',
                        'total?': 'number.integer',
                        'won?': 'number.integer',
                      }),
                      'yesterday?': type({
                        'lost?': 'number.integer',
                        'pending?': 'number.integer',
                        'postponed?': 'number.integer',
                        'total?': 'number.integer',
                        'won?': 'number.integer',
                      }),
                    }),
                    'market?': 'string',
                  }),
                }),
              ),
            },
          },
          description:
            'Good request, returns object that contains accuracy and other datails about predictions.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(type({ 'errors?': type({}) })) } },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type({ 'errors?': type({}) })) } },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', type({ 'x-rapidapi-key?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/predictions/:id',
    describeRoute({
      description: 'Returns all predictions available for a match id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(type({})).array() })) },
          },
          description:
            'Good request, returns object that contains all the predictions for a certain event.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(type({ 'errors?': type({}) })) } },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
