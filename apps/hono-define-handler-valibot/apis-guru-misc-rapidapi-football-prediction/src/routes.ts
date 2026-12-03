import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiV2ListFederationsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-rapidapi-key': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(v.string()) })),
})

export const getApiV2ListMarketsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-rapidapi-key': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({ all: v.array(v.string()), allowed_for_your_subscription: v.array(v.string()) }),
      ),
    }),
  ),
})

export const getApiV2PerformanceStatsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-rapidapi-key': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.partial(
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
})

export const getApiV2PredictionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-rapidapi-key': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getApiV2PredictionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ data: v.array(v.object({})) })),
})
