import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  BoxScoreSchema,
  BoxScoreV3Schema,
  ByeSchema,
  DailyFantasyPlayerSchema,
  DailyFantasyScoringSchema,
  DfsSlateSchema,
  FantasyDefenseGameSchema,
  FantasyDefenseSeasonSchema,
  FantasyPlayerSchema,
  GameSchema,
  InjurySchema,
  NewsSchema,
  PlayerSchema,
  PlayerDetailSchema,
  PlayerGameSchema,
  PlayerGameRedZoneSchema,
  PlayerInfoSchema,
  PlayerOwnershipSchema,
  PlayerSeasonSchema,
  PlayerSeasonRedZoneSchema,
  PlayerSeasonThirdDownSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveBoxScores',
    describeRoute({
      description:
        'This method returns box scores for all games that are either in-progress or have been updated within the last 30 minutes.',
      operationId: 'LegacyBoxScoresActive',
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
      summary: 'Legacy Box Scores Active',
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
    '/:format/AllTeams',
    describeRoute({
      description: 'Gets all teams, including pro bowl teams.',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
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
    '/:format/BoxScore/:season/:week/:hometeam',
    describeRoute({
      operationId: 'LegacyBoxScore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoxScoreSchema)) },
          },
          description: '',
        },
      },
      summary: 'Legacy Box Score',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          hometeam: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreByScoreIDV3/:scoreid',
    describeRoute({
      operationId: 'BoxScoreByScoreidV',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoxScoreV3Schema)) },
          },
          description: '',
        },
      },
      summary: 'Box Score by ScoreID V3',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          scoreid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoreV3/:season/:week/:hometeam',
    describeRoute({
      operationId: 'BoxScoreV',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoxScoreV3Schema)) },
          },
          description: '',
        },
      },
      summary: 'Box Score V3',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          hometeam: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:season/:week',
    describeRoute({
      description: 'This method returns all box scores for a given season and week.',
      operationId: 'LegacyBoxScores',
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
      summary: 'Legacy Box Scores',
    }),
    validator(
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
    '/:format/BoxScoresDelta/:season/:week/:minutes',
    describeRoute({
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes.',
      operationId: 'LegacyBoxScoresDelta',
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
      summary: 'Legacy Box Scores Delta',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes',
    describeRoute({
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes. You can also filter by type of player stats to include, such as traditional fantasy players, IDP players or all players.',
      operationId: 'BoxScoresDeltaV',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoxScoreV3Schema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores Delta V3',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          playerstoinclude: Schema.Literals(['all', 'fantasy', 'idp']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Byes/:season',
    describeRoute({
      description: 'Get bye weeks for the teams during a specified NFL season. ',
      operationId: 'ByeWeeks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ByeSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Bye Weeks',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
    describeRoute({
      description:
        'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
      operationId: 'SeasonCurrent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Season Current',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentWeek',
    describeRoute({
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
      operationId: 'WeekCurrent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Week Current',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DailyFantasyPlayers/:date',
    describeRoute({
      operationId: 'DailyFantasyPlayers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DailyFantasyPlayerSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Daily Fantasy Players',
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
    '/:format/DailyFantasyPoints/:date',
    describeRoute({
      operationId: 'DailyFantasyScoring',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DailyFantasyScoringSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Daily Fantasy Scoring',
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
    '/:format/DfsSlatesByWeek/:season/:week',
    describeRoute({
      operationId: 'DfsSlatesByWeek',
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
      summary: 'DFS Slates by Week',
    }),
    validator(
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
    '/:format/FantasyDefenseByGame/:season/:week',
    describeRoute({
      operationId: 'FantasyDefenseGameStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FantasyDefenseGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Fantasy Defense Game Stats',
    }),
    validator(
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
    '/:format/FantasyDefenseByGameByTeam/:season/:week/:team',
    describeRoute({
      operationId: 'FantasyDefenseGameStatsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FantasyDefenseGameSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Fantasy Defense Game Stats by Team',
    }),
    validator(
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
    '/:format/FantasyDefenseBySeason/:season',
    describeRoute({
      operationId: 'FantasyDefenseSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FantasyDefenseSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Fantasy Defense Season Stats',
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
    '/:format/FantasyDefenseBySeasonByTeam/:season/:team',
    describeRoute({
      operationId: 'FantasyDefenseSeasonStatsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FantasyDefenseSeasonSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Fantasy Defense Season Stats by Team',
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
    '/:format/FantasyPlayers',
    describeRoute({
      description:
        'This method returns a comprehensive list of draftable fantasy football players, including QB, RB, WR, TE, K and DEF.  Players are sorted by ADP (AverageDraftPosition).',
      operationId: 'FantasyPlayersWithAdp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FantasyPlayerSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Fantasy Players with ADP',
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
    '/:format/FantasyPlayersIDP',
    describeRoute({
      description:
        'This method returns the top 300+ IDP Fantasy Players for the current or upcoming season, ordered by AverageDraftPositionIDP.',
      operationId: 'IdpFantasyPlayersWithAdp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FantasyPlayerSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'IDP Fantasy Players with ADP',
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
    '/:format/FinalBoxScores',
    describeRoute({
      operationId: 'LegacyBoxScoresFinal',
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
      summary: 'Legacy Box Scores Final',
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
    '/:format/GameLeagueLeaders/:season/:week/:position/:column',
    describeRoute({
      operationId: 'LeagueLeadersByWeek',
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
      summary: 'League Leaders by Week',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          position: Schema.Literals([
            'ALL',
            'OFFENSE',
            'QB',
            'RB',
            'WR',
            'TE',
            'DEFENSE',
            'DL',
            'LB',
            'DB',
            'K',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          column: Schema.Literals([
            'FantasyPoints',
            'PassingYards',
            'RushingYards',
            'Receptions',
            'Sacks',
            'Interceptions',
            'Touchdowns',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GameStats/:season',
    describeRoute({
      description: 'Game stats for a specified season.',
      operationId: 'GameStatsBySeasonDeprecatedUseTeamGameStatsInstead',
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
      summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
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
    '/:format/GameStatsByWeek/:season/:week',
    describeRoute({
      description: 'Game stats for a specified season and week.',
      operationId: 'GameStatsByWeekDeprecatedUseTeamGameStatsInstead',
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
      summary: 'Game Stats by Week (Deprecated, use Team Game Stats instead)',
    }),
    validator(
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
    '/:format/Injuries/:season/:week',
    describeRoute({
      operationId: 'Injuries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InjurySchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Injuries',
    }),
    validator(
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
    '/:format/Injuries/:season/:week/:team',
    describeRoute({
      operationId: 'InjuriesByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InjurySchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Injuries by Team',
    }),
    validator(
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
    '/:format/LastCompletedSeason',
    describeRoute({
      description:
        'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
      operationId: 'SeasonLastCompleted',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Season Last Completed',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LastCompletedWeek',
    describeRoute({
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
      operationId: 'WeekLastCompleted',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Week Last Completed',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LiveBoxScores',
    describeRoute({
      operationId: 'LegacyBoxScoresLive',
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
      summary: 'Legacy Box Scores Live',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, date: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, playerid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByTeam/:team',
    describeRoute({
      operationId: 'NewsByTeam',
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
      summary: 'News by Team',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, team: Schema.String })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlayerDetailSchema)) },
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
    '/:format/PlayerGameRedZoneInsideFiveStats/:season/:week',
    describeRoute({
      operationId: 'PlayerGameRedZoneStatsInsideFive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameRedZoneSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Red Zone Stats Inside Five',
    }),
    validator(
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
    '/:format/PlayerGameRedZoneInsideTenStats/:season/:week',
    describeRoute({
      operationId: 'PlayerGameRedZoneStatsInsideTen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameRedZoneSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Red Zone Stats Inside Ten',
    }),
    validator(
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
    '/:format/PlayerGameRedZoneStats/:season/:week',
    describeRoute({
      operationId: 'PlayerGameRedZoneStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerGameRedZoneSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Red Zone Stats',
    }),
    validator(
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
    '/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid',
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
          season: Schema.String,
          week: Schema.String,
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
    '/:format/PlayerGameStatsByTeam/:season/:week/:team',
    describeRoute({
      operationId: 'PlayerGameStatsByTeam',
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
      summary: 'Player Game Stats by Team',
    }),
    validator(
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
    '/:format/PlayerGameStatsByWeek/:season/:week',
    describeRoute({
      operationId: 'PlayerGameStatsByWeek',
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
      summary: 'Player Game Stats by Week',
    }),
    validator(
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
    '/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes',
    describeRoute({
      operationId: 'PlayerGameStatsByWeekDelta',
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
      summary: 'Player Game Stats by Week Delta',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsDelta/:minutes',
    describeRoute({
      operationId: 'PlayerGameStatsDelta',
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
      summary: 'Player Game Stats Delta',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerOwnership/:season/:week',
    describeRoute({
      operationId: 'FantasyPlayerOwnershipPercentagesSeasonLong',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerOwnershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Fantasy Player Ownership Percentages (Season-Long)',
    }),
    validator(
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
    '/:format/PlayerSeasonRedZoneInsideFiveStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonRedZoneStatsInsideFive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonRedZoneSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Red Zone Stats Inside Five',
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
    '/:format/PlayerSeasonRedZoneInsideTenStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonRedZoneStatsInsideTen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonRedZoneSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Red Zone Stats Inside Ten',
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
    '/:format/PlayerSeasonRedZoneStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonRedZoneStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonRedZoneSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Red Zone Stats',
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
    '/:format/PlayerSeasonStatsByPlayerID/:season/:playerid',
    describeRoute({
      operationId: 'PlayerSeasonStatsByPlayer',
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
      summary: 'Player Season Stats by Player',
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
    '/:format/PlayerSeasonThirdDownStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonThirdDownStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonThirdDownSchema)),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Third Down Stats',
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
      operationId: 'PlayerDetailsByAvailable',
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
      summary: 'Player Details by Available',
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
      operationId: 'PlayerDetailsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerDetailSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Details by Team',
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
    '/:format/ProBowlers/:season',
    describeRoute({
      operationId: 'ProBowlers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlayerInfoSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Pro Bowlers',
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
    '/:format/RecentlyUpdatedBoxScores/:minutes',
    describeRoute({
      operationId: 'LegacyBoxScoresDeltaCurrentWeek',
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
      summary: 'Legacy Box Scores Delta (Current Week)',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          minutes: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Rookies/:season',
    describeRoute({
      operationId: 'PlayerDetailsByRookieDraftYear',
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
      summary: 'Player Details by Rookie Draft Year',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedules/:season',
    describeRoute({
      description: 'Game schedule for a specified season.',
      operationId: 'Schedule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Scores/:season',
    describeRoute({
      description: 'Game scores for a specified season.',
      operationId: 'ScoresBySeason',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Scores by Season ',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByDate/:date',
    describeRoute({
      description: 'Get game scores for a specified week of a season.',
      operationId: 'ScoresByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Scores by Date',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, date: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/ScoresByWeek/:season/:week',
    describeRoute({
      description: 'Get game scores for a specified week of a season.',
      operationId: 'ScoresByWeek',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Scores by Week',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.String, season: Schema.String, week: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonLeagueLeaders/:season/:position/:column',
    describeRoute({
      operationId: 'LeagueLeadersBySeason',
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
      summary: 'League Leaders by Season',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          season: Schema.String,
          position: Schema.Literals([
            'ALL',
            'OFFENSE',
            'QB',
            'RB',
            'WR',
            'TE',
            'DEFENSE',
            'DL',
            'LB',
            'DB',
            'K',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          column: Schema.Literals([
            'FantasyPoints',
            'PassingYards',
            'RushingYards',
            'Receptions',
            'Sacks',
            'Interceptions',
            'Touchdowns',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedBoxScoresV3/:numberofplays',
    describeRoute({
      description:
        'Gets simulated live box scores of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'BoxScoresVSimulation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BoxScoreV3Schema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores V3 Simulation',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          numberofplays: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedScores/:numberofplays',
    describeRoute({
      description:
        'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'ScoresByWeekSimulation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Scores by Week Simulation',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          numberofplays: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    describeRoute({
      description: 'This method returns all stadiums.',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStats/:season/:week',
    describeRoute({
      operationId: 'TeamGameStats',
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
      summary: 'Team Game Stats',
    }),
    validator(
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
    '/:format/Teams',
    describeRoute({
      description: 'Gets all active teams.',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams/:season',
    describeRoute({
      description: 'List of teams playing in a specified season.',
      operationId: 'TeamsBySeason',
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
      summary: 'Teams by Season',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Timeframes/:type',
    describeRoute({
      description: 'Get detailed information about past, present, and future timeframes.',
      operationId: 'Timeframes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TimeframeSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Timeframes',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingSeason',
    describeRoute({
      description:
        'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
      operationId: 'SeasonUpcoming',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Season Upcoming',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingWeek',
    describeRoute({
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
      operationId: 'WeekUpcoming',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Week Upcoming',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
