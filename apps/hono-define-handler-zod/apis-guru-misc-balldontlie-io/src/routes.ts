import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApiV1GamesHandler = defineHandler({
  query: z.object({
    'seasons[]': z
      .string()
      .meta({ examples: ['2018'] })
      .exactOptional(),
    'team_ids[]': z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
})

export const getApiV1Games32881Handler = defineHandler({})

export const getApiV1PlayersHandler = defineHandler({
  query: z.object({
    search: z
      .string()
      .meta({ examples: ['lebron'] })
      .exactOptional(),
  }),
})

export const getApiV1Players237Handler = defineHandler({})

export const getApiV1StatsHandler = defineHandler({
  query: z.object({
    'season[]': z
      .string()
      .meta({ examples: ['2018'] })
      .exactOptional(),
    'player_ids[]': z
      .string()
      .meta({ examples: ['237'] })
      .exactOptional(),
  }),
})

export const getApiV1TeamsHandler = defineHandler({})

export const getApiV1Teams1Handler = defineHandler({})
