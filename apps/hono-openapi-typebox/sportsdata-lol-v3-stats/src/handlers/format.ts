import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AreaSchema,
  BoxScoreSchema,
  ChampionSchema,
  CompetitionSchema,
  CompetitionDetailSchema,
  GameSchema,
  ItemSchema,
  MembershipSchema,
  PlayerSchema,
  SeasonTeamSchema,
  SpellSchema,
  StandingSchema,
  TeamSchema,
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
      description: 'Memberships (Active)',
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
      description: 'Areas (Countries)',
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
      description: 'Games by Date',
      operationId: 'BoxScore',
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
      description: 'Games by Date',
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
    '/:format/Champions',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Champions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChampionSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Champions',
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
    '/:format/CompetitionDetails/:competitionid',
    describeRoute({
      description: 'Competition Fixtures (League Details)',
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
          competitionid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    describeRoute({
      description: 'Competitions (Leagues)',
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
    '/:format/GamesByDate/:date',
    describeRoute({
      description: 'Games by Date',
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
      description: 'Memberships (Historical)',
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
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Historical)',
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
    '/:format/Items',
    describeRoute({
      description: 'Competitions (Leagues)',
      operationId: 'Items',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ItemSchema))) },
          },
          description: '',
        },
      },
      summary: 'Items',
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
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Active)',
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
      description: 'Player',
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
    '/:format/Players',
    describeRoute({
      description: 'Players',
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
      description: 'Players by Team',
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
    '/:format/Schedule/:roundid',
    describeRoute({
      description: 'Schedule',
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
      description: 'Season Teams',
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
    '/:format/Spells',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Spells',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SpellSchema))) },
          },
          description: '',
        },
      },
      summary: 'Spells',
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
    '/:format/Standings/:roundid',
    describeRoute({
      description: 'Standings',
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
    '/:format/Teams',
    describeRoute({
      description: 'Teams',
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
    '/:format/Venues',
    describeRoute({
      description: 'Venues',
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
