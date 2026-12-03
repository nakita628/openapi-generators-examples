import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const formatHandler = new Hono()
  .get(
    '/:format/AreAnyGamesInProgress',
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
    '/:format/BoxScore/:gameid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          gameid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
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
    '/:format/BoxScoresDelta/:date/:minutes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          date: Schema.String,
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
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
    '/:format/Games/:season',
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
    '/:format/GamesByDate/:date',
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
    '/:format/LeagueHierarchy',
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
    '/:format/Player/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          playerid: Schema.String,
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
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          date: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByDate/:date',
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
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          date: Schema.String,
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']),
          season: Schema.String,
          playerid: Schema.String,
          numberofgames: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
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
    '/:format/PlayerSeasonStatsByPlayer/:season/:playerid',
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
    '/:format/PlayerSeasonStatsByTeam/:season/:team',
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
    '/:format/Players',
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
    '/:format/Players/:team',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          team: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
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
    '/:format/TeamGameStatsByDate/:date',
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
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']),
          season: Schema.String,
          teamid: Schema.String,
          numberofgames: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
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
    '/:format/Tournament/:season',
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
    '/:format/teams',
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
