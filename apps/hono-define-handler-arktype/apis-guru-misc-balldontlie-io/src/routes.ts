import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiV1GamesHandler = defineHandler({
  query: { '~standard': type({ 'seasons[]?': 'string', 'team_ids[]?': 'string' })['~standard'] },
})

export const getApiV1Games32881Handler = defineHandler({})

export const getApiV1PlayersHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
})

export const getApiV1Players237Handler = defineHandler({})

export const getApiV1StatsHandler = defineHandler({
  query: { '~standard': type({ 'season[]?': 'string', 'player_ids[]?': 'string' })['~standard'] },
})

export const getApiV1TeamsHandler = defineHandler({})

export const getApiV1Teams1Handler = defineHandler({})
