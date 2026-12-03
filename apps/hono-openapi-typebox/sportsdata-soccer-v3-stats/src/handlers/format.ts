import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AreaSchema,
  BoxScoreSchema,
  CompetitionSchema,
  CompetitionDetailSchema,
  DfsSlateSchema,
  GameSchema,
  MembershipSchema,
  PlayerSchema,
  PlayerGameSchema,
  PlayerSeasonSchema,
  SeasonTeamSchema,
  StandingSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
  VenueSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    describeRoute({
      operationId: 'MembershipsActive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships (Active)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    describeRoute({
      operationId: 'AreasCountries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AreaSchema))) },
          },
          description: '',
        },
      },
      summary: 'Areas (Countries)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Score',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          gameid: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(BoxScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresByCompetition/:competition/:date',
    describeRoute({
      operationId: 'BoxScoresByDateByCompetition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BoxScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores by Date by Competition',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
          date: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(BoxScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores by Date Delta',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
          minutes: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes',
    describeRoute({
      operationId: 'BoxScoresDeltaByDateByCompetition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BoxScoreSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Box Scores Delta by Date by Competition',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
          date: Type.String(),
          minutes: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competition',
    describeRoute({
      operationId: 'CompetitionFixturesLeagueDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CompetitionDetailSchema)) },
          },
          description: '',
        },
      },
      summary: 'Competition Fixtures (League Details)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    describeRoute({
      operationId: 'CompetitionHierarchyLeagueHierarchy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AreaSchema))) },
          },
          description: '',
        },
      },
      summary: 'Competition Hierarchy (League Hierarchy)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    describeRoute({
      operationId: 'CompetitionsLeagues',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CompetitionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Competitions (Leagues)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Dfs Slates By Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
          date: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    describeRoute({
      operationId: 'MembershipsHistorical',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships (Historical)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionHistorical',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Historical)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamHistorical',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships by Team (Historical)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          teamid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionActive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Active)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          competition: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamActive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships by Team (Active)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          teamid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    describeRoute({
      operationId: 'Player',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Player',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          playerid: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Stats by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Game Stats by Player',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:roundid',
    describeRoute({
      operationId: 'PlayerSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          roundid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid',
    describeRoute({
      operationId: 'PlayerSeasonStatsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats by Player',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          roundid: Type.String(),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:roundid/:team',
    describeRoute({
      operationId: 'PlayerSeasonStatsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Player Season Stats by Team',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          roundid: Type.String(),
          team: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'Players',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Players',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    describeRoute({
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayerSchema))) },
          },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          teamid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    describeRoute({
      operationId: 'MembershipsRecentlyChanged',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MembershipSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Memberships (Recently Changed)',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          days: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          roundid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    describeRoute({
      operationId: 'SeasonTeams',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SeasonTeamSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Season Teams',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          seasonid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(StandingSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          roundid: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(TeamGameSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamSeasonSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          roundid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    describeRoute({
      operationId: 'Teams',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TeamSchema))) },
          },
          description: '',
        },
      },
      summary: 'Teams',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    describeRoute({
      operationId: 'UpcomingDfsSlatesByCompetition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DfsSlateSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Upcoming Dfs Slates By Competition',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
          competitionId: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    describeRoute({
      operationId: 'UpcomingScheduleByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: '',
        },
      },
      summary: 'Upcoming Schedule By Player',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    describeRoute({
      operationId: 'Venues',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VenueSchema))) },
          },
          description: '',
        },
      },
      summary: 'Venues',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
