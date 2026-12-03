import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              schema: resolver(z.object({ data: z.array(z.string()).exactOptional() })),
            },
          },
          description: 'Static response, shows available federations.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(z.object({ errors: z.object({}).exactOptional() })),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', z.object({ 'x-rapidapi-key': z.uuid().exactOptional() })),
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
                z.object({
                  data: z
                    .object({
                      all: z.array(z.string()).exactOptional(),
                      allowed_for_your_subscription: z.array(z.string()).exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Static response, shows available markets for the current subscription and all available markets in general.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(z.object({ errors: z.object({}).exactOptional() })),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', z.object({ 'x-rapidapi-key': z.uuid().exactOptional() })),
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
                z.object({
                  data: z
                    .object({
                      accuracy: z
                        .object({
                          last_14_days: z.number().exactOptional(),
                          last_30_days: z.number().exactOptional(),
                          last_7_days: z.number().exactOptional(),
                          yesterday: z.number().exactOptional(),
                        })
                        .exactOptional(),
                      details: z
                        .object({
                          last_14_days: z
                            .object({
                              lost: z.int().exactOptional(),
                              pending: z.int().exactOptional(),
                              postponed: z.int().exactOptional(),
                              total: z.int().exactOptional(),
                              won: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          last_30_days: z
                            .object({
                              lost: z.int().exactOptional(),
                              pending: z.int().exactOptional(),
                              postponed: z.int().exactOptional(),
                              total: z.int().exactOptional(),
                              won: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          last_7_days: z
                            .object({
                              lost: z.int().exactOptional(),
                              pending: z.int().exactOptional(),
                              postponed: z.int().exactOptional(),
                              total: z.int().exactOptional(),
                              won: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          yesterday: z
                            .object({
                              lost: z.int().exactOptional(),
                              pending: z.int().exactOptional(),
                              postponed: z.int().exactOptional(),
                              total: z.int().exactOptional(),
                              won: z.int().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      market: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Good request, returns object that contains accuracy and other datails about predictions.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(z.object({ errors: z.object({}).exactOptional() })),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', z.object({ 'x-rapidapi-key': z.uuid().exactOptional() })),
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
              schema: resolver(z.object({ errors: z.object({}).exactOptional() })),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator('header', z.object({ 'x-rapidapi-key': z.uuid().exactOptional() })),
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
              schema: resolver(z.object({ data: z.array(z.object({})).exactOptional() })),
            },
          },
          description:
            'Good request, returns object that contains all the predictions for a certain event.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(z.object({ errors: z.object({}).exactOptional() })),
            },
          },
          description: 'Bad request, check response for detailed errors.',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
