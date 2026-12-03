import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'seasons[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2018'] })),
          'team_ids[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/games/32881', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/players',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lebron'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/players/237', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'season[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2018'] })),
          'player_ids[]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['237'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/teams', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/teams/1', (c) => { throw new Error('Not implemented') })
