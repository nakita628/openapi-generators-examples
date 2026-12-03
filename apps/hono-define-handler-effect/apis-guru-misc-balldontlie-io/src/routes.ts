import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApiV1GamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'seasons[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2018'] })),
      'team_ids[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
})

export const getApiV1Games32881Handler = defineHandler({})

export const getApiV1PlayersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lebron'] })),
    }),
  ),
})

export const getApiV1Players237Handler = defineHandler({})

export const getApiV1StatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'season[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2018'] })),
      'player_ids[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['237'] })),
    }),
  ),
})

export const getApiV1TeamsHandler = defineHandler({})

export const getApiV1Teams1Handler = defineHandler({})
