import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  BoxScoreSchema,
  DfsSlateSchema,
  GameSchema,
  NewsSchema,
  PlayerSchema,
  PlayerGameSchema,
  PlayerSeasonSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/AllTeams',
    describeRoute({
      operationId: 'TeamsAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Teams (All)',
    }),
    validator(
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
    '/:format/AreAnyGamesInProgress',
    describeRoute({
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
      operationId: 'AreGamesInProgress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '',
        },
      },
      summary: 'Are Games In Progress',
    }),
    validator(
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
    describeRoute({
      operationId: 'BoxScore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoxScoreSchema)) },
          },
          description: '',
        },
      },
      summary: 'Box Score',
    }),
    validator(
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
    describeRoute({
      operationId: 'BoxScoresByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores by Date',
    }),
    validator(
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
    describeRoute({
      operationId: 'BoxScoresByDateDelta',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores by Date Delta',
    }),
    validator(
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
    describeRoute({
      operationId: 'CurrentSeason',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SeasonSchema)) },
          },
          description: '',
        },
      },
      summary: 'Current Season',
    }),
    validator(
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
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'DFS Slates by Date',
    }),
    validator(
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
    '/:format/FreeAgents',
    describeRoute({
      operationId: 'PlayerDetailsByFreeAgents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Details by Free Agents',
    }),
    validator(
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
    describeRoute({
      operationId: 'Schedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Schedules',
    }),
    validator(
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
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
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
    '/:format/HitterVsPitcher/:hitterid/:pitcherid',
    describeRoute({
      operationId: 'BatterVsPitcherStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Batter vs. Pitcher Stats',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          hitterid: Schema.String,
          pitcherid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    describeRoute({
      operationId: 'News',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NewsSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'News',
    }),
    validator(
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
    '/:format/NewsByDate/:date',
    describeRoute({
      operationId: 'NewsByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NewsSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'News by Date',
    }),
    validator(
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
    '/:format/NewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'NewsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NewsSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'News by Player',
    }),
    validator(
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
    '/:format/Player/:playerid',
    describeRoute({
      operationId: 'PlayerDetailsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlayerSchema)) },
          },
          description: '',
        },
      },
      summary: 'Player Details by Player',
    }),
    validator(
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
    '/:format/PlayerGameStatsByDate/:date',
    describeRoute({
      operationId: 'PlayerGameStatsByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Stats by Date',
    }),
    validator(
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
    describeRoute({
      operationId: 'PlayerGameStatsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlayerGameSchema)) },
          },
          description: '',
        },
      },
      summary: 'Player Game Stats by Player',
    }),
    validator(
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
    describeRoute({
      operationId: 'PlayerGameLogsBySeason',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Logs By Season',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['JSON', 'XML']),
          season: Schema.String,
          playerid: Schema.String,
          numberofgames: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonAwayStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonAwayStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Away Stats',
    }),
    validator(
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
    '/:format/PlayerSeasonHomeStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonHomeStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Home Stats',
    }),
    validator(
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
    '/:format/PlayerSeasonSplitStats/:season/:split',
    describeRoute({
      operationId: 'PlayerSeasonSplitStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Split Stats',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          split: Schema.Literals(['L', 'R', 'S']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('L')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats',
    }),
    validator(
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
    describeRoute({
      operationId: 'PlayerSeasonStatsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlayerSeasonSchema)) },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats By Player',
    }),
    validator(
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
    describeRoute({
      operationId: 'PlayerSeasonStatsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats by Team',
    }),
    validator(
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
    '/:format/PlayerSeasonStatsSplitByTeam/:season',
    describeRoute({
      operationId: 'PlayerSeasonStatsSplitByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats Split By Team',
    }),
    validator(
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
    '/:format/Players',
    describeRoute({
      operationId: 'PlayerDetailsByActive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Details by Active',
    }),
    validator(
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
    describeRoute({
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator(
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
    describeRoute({
      operationId: 'Stadiums',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StadiumSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Stadiums',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:season',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StandingSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator(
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
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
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
    describeRoute({
      description: 'Game by game log of total team statistics.',
      operationId: 'TeamGameLogsBySeason',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Game Logs By Season',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['JSON', 'XML']),
          season: Schema.String,
          teamid: Schema.String,
          numberofgames: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamHittersVsPitcher/:gameid/:team',
    describeRoute({
      operationId: 'TeamHittingVsStartingPitcher',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Hitting vs. Starting Pitcher',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          gameid: Schema.String,
          team: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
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
    describeRoute({
      operationId: 'TeamsActive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Teams (Active)',
    }),
    validator(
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
