import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.Literals(['json', 'xml']), date: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers/:competition',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          competition: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByCompetition/:competition/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          competition: Schema.String,
          date: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          date: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          date: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.Literals(['json', 'xml']), competitionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
