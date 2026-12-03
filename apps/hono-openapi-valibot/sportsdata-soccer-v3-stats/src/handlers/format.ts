import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    describeRoute({
      operationId: 'MembershipsActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships (Active)',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    describeRoute({
      operationId: 'AreasCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AreaSchema)) } },
          description: '',
        },
      },
      summary: 'Areas (Countries)',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScore/:gameid',
    describeRoute({
      operationId: 'BoxScore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BoxScoreSchema) } },
          description: '',
        },
      },
      summary: 'Box Score',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), gameid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    describeRoute({
      operationId: 'BoxScoresByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresByCompetition/:competition/:date',
    describeRoute({
      operationId: 'BoxScoresByDateByCompetition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date by Competition',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competition: v.string(),
        date: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDelta/:date/:minutes',
    describeRoute({
      operationId: 'BoxScoresByDateDelta',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date Delta',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        date: v.string(),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes',
    describeRoute({
      operationId: 'BoxScoresDeltaByDateByCompetition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Scores Delta by Date by Competition',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competition: v.string(),
        date: v.string(),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competition',
    describeRoute({
      operationId: 'CompetitionFixturesLeagueDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CompetitionDetailSchema) } },
          description: '',
        },
      },
      summary: 'Competition Fixtures (League Details)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    describeRoute({
      operationId: 'CompetitionHierarchyLeagueHierarchy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AreaSchema)) } },
          description: '',
        },
      },
      summary: 'Competition Hierarchy (League Hierarchy)',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    describeRoute({
      operationId: 'CompetitionsLeagues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CompetitionSchema)) } },
          description: '',
        },
      },
      summary: 'Competitions (Leagues)',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'Dfs Slates By Date',
    }),
    validator('param', v.object({ format: v.picklist(['json', 'xml']), date: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    describeRoute({
      operationId: 'MembershipsHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships (Historical)',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Historical)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Team (Historical)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Active)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Team (Active)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    describeRoute({
      operationId: 'Player',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerSchema) } },
          description: '',
        },
      },
      summary: 'Player',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByDate/:date',
    describeRoute({
      operationId: 'PlayerGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerGameSchema)) } },
          description: '',
        },
      },
      summary: 'Player Game Stats by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'PlayerGameStatsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerGameSchema)) } },
          description: '',
        },
      },
      summary: 'Player Game Stats by Player',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        date: v.string(),
        playerid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:roundid',
    describeRoute({
      operationId: 'PlayerSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Player Season Stats',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid',
    describeRoute({
      operationId: 'PlayerSeasonStatsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Player Season Stats by Player',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        roundid: v.string(),
        playerid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStatsByTeam/:roundid/:team',
    describeRoute({
      operationId: 'PlayerSeasonStatsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Player Season Stats by Team',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        roundid: v.string(),
        team: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'Players',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Players',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    describeRoute({
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    describeRoute({
      operationId: 'MembershipsRecentlyChanged',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships (Recently Changed)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), days: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    describeRoute({
      operationId: 'SeasonTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SeasonTeamSchema)) } },
          description: '',
        },
      },
      summary: 'Season Teams',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StandingSchema)) } },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamGameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    describeRoute({
      operationId: 'Teams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSchema)) } },
          description: '',
        },
      },
      summary: 'Teams',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    describeRoute({
      operationId: 'UpcomingDfsSlatesByCompetition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'Upcoming Dfs Slates By Competition',
    }),
    validator(
      'param',
      v.object({ format: v.picklist(['json', 'xml']), competitionId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    describeRoute({
      operationId: 'UpcomingScheduleByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Upcoming Schedule By Player',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    describeRoute({
      operationId: 'Venues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(VenueSchema)) } },
          description: '',
        },
      },
      summary: 'Venues',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
