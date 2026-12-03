import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AreaSchema,
  CanceledMembershipSchema,
  CompetitionSchema,
  CompetitionDetailSchema,
  GameSchema,
  MembershipSchema,
  PlayerSchema,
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
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships (Active)',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    describeRoute({
      operationId: 'AreasCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AreaSchema).array()) } },
          description: '',
        },
      },
      summary: 'Areas (Countries)',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CanceledMemberships',
    describeRoute({
      operationId: 'CanceledMemberships',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CanceledMembershipSchema) } },
          description: '',
        },
      },
      summary: 'Canceled Memberships',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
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
    validator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    describeRoute({
      operationId: 'CompetitionHierarchyLeagueHierarchy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AreaSchema).array()) } },
          description: '',
        },
      },
      summary: 'Competition Hierarchy (League Hierarchy)',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    describeRoute({
      operationId: 'CompetitionsLeagues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CompetitionSchema).array()) } },
          description: '',
        },
      },
      summary: 'Competitions (Leagues)',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    describeRoute({
      operationId: 'MembershipsHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships (Historical)',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Historical)',
    }),
    validator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships by Team (Historical)',
    }),
    validator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Active)',
    }),
    validator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships by Team (Active)',
    }),
    validator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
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
    validator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'Players',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Players',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    describeRoute({
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator('param', type({ format: "'xml' | 'json'", teamid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    describeRoute({
      operationId: 'MembershipsRecentlyChanged',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
          description: '',
        },
      },
      summary: 'Memberships (Recently Changed)',
    }),
    validator('param', type({ format: "'xml' | 'json'", days: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    describeRoute({
      operationId: 'SeasonTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SeasonTeamSchema).array()) } },
          description: '',
        },
      },
      summary: 'Season Teams',
    }),
    validator('param', type({ format: "'xml' | 'json'", seasonid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(StandingSchema).array()) } },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator('param', type({ format: "'xml' | 'json'", roundid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    describeRoute({
      operationId: 'Teams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
          description: '',
        },
      },
      summary: 'Teams',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    describeRoute({
      operationId: 'UpcomingScheduleByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Upcoming Schedule By Player',
    }),
    validator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    describeRoute({
      operationId: 'Venues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(VenueSchema).array()) } },
          description: '',
        },
      },
      summary: 'Venues',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
