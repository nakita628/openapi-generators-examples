import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiV1GamesHandler = defineHandler({
  query: v.partial(
    v.object({
      'seasons[]': v.pipe(v.string(), v.metadata({ examples: ['2018'] })),
      'team_ids[]': v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
})

export const getApiV1Games32881Handler = defineHandler({})

export const getApiV1PlayersHandler = defineHandler({
  query: v.partial(v.object({ search: v.pipe(v.string(), v.metadata({ examples: ['lebron'] })) })),
})

export const getApiV1Players237Handler = defineHandler({})

export const getApiV1StatsHandler = defineHandler({
  query: v.partial(
    v.object({
      'season[]': v.pipe(v.string(), v.metadata({ examples: ['2018'] })),
      'player_ids[]': v.pipe(v.string(), v.metadata({ examples: ['237'] })),
    }),
  ),
})

export const getApiV1TeamsHandler = defineHandler({})

export const getApiV1Teams1Handler = defineHandler({})
