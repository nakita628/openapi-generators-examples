import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ByeSchema,
  GameSchema,
  NewsSchema,
  PlayerSchema,
  PlayerDetailSchema,
  RefereeSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamSchema,
  TeamDepthChartSchema,
  TeamGameSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from '../components'

export const formatHandler = new Hono()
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
    '/:format/DepthCharts',
    describeRoute({
      description:
        'Depth charts for all NFL teams split by offensive, defensive, and special teams position groupings.',
      operationId: 'DepthCharts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamDepthChartSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Depth Charts',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['XML', 'JSON']) })),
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
    '/:format/GameStats/:season',
    describeRoute({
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
    '/:format/LastCompletedWeek',
    describeRoute({
      description:
        'Number of the last completed week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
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
    '/:format/Ping/:seconds',
    describeRoute({
      description: 'Ping NFL API',
      operationId: 'XPing',
      responses: {
        '200': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
      },
      summary: 'X Ping',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          seconds: Schema.String,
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
    '/:format/Referees',
    describeRoute({
      description: 'Returns full list of NFL Referees',
      operationId: 'Referees',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RefereeSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Referees',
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
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('XML')),
          ),
          type: Schema.Literals(['current', 'upcoming', 'completed', 'recent', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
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
    '/:format/UpcomingWeek',
    describeRoute({
      description:
        'Number of the upcoming week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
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
