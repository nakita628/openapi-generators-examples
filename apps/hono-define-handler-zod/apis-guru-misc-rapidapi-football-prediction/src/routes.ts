import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApiV2ListFederationsHandler = defineHandler({
  header: z.object({ 'x-rapidapi-key': z.uuid().exactOptional() }),
  response: z.object({ data: z.array(z.string()).exactOptional() }),
})

export const getApiV2ListMarketsHandler = defineHandler({
  header: z.object({ 'x-rapidapi-key': z.uuid().exactOptional() }),
  response: z.object({
    data: z
      .object({
        all: z.array(z.string()).exactOptional(),
        allowed_for_your_subscription: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV2PerformanceStatsHandler = defineHandler({
  header: z.object({ 'x-rapidapi-key': z.uuid().exactOptional() }),
  response: z.object({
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
})

export const getApiV2PredictionsHandler = defineHandler({
  header: z.object({ 'x-rapidapi-key': z.uuid().exactOptional() }),
})

export const getApiV2PredictionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ data: z.array(z.object({})).exactOptional() }),
})
