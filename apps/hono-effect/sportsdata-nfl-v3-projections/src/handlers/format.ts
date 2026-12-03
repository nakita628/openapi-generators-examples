import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          slateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          date: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByWeek/:season/:week',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseProjectionsByGame/:season/:week',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/FantasyDefenseProjectionsBySeason/:season',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          team: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          team: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByWeek/:season/:week',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayerID/:season/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          team: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlateOwnershipProjections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
