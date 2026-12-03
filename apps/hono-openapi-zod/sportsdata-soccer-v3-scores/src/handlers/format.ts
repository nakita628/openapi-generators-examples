import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships (Active)',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Areas',
    describeRoute({
      operationId: 'AreasCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AreaSchema)) } },
          description: '',
        },
      },
      summary: 'Areas (Countries)',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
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
    validator('param', z.object({ format: z.enum(['xml', 'json']) })),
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
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionHierarchy',
    describeRoute({
      operationId: 'CompetitionHierarchyLeagueHierarchy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AreaSchema)) } },
          description: '',
        },
      },
      summary: 'Competition Hierarchy (League Hierarchy)',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    describeRoute({
      operationId: 'CompetitionsLeagues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CompetitionSchema)) } },
          description: '',
        },
      },
      summary: 'Competitions (Leagues)',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByDate/:date',
    describeRoute({
      operationId: 'GamesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Games by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMemberships',
    describeRoute({
      operationId: 'MembershipsHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships (Historical)',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Historical)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Team (Historical)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByCompetition/:competition',
    describeRoute({
      operationId: 'MembershipsByCompetitionActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Competition (Active)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      operationId: 'MembershipsByTeamActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships by Team (Active)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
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
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'Players',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Players',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayersByTeam/:teamid',
    describeRoute({
      operationId: 'PlayersByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Players by Team',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RecentlyChangedMemberships/:days',
    describeRoute({
      operationId: 'MembershipsRecentlyChanged',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
          description: '',
        },
      },
      summary: 'Memberships (Recently Changed)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), days: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Schedule/:roundid',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SeasonTeams/:seasonid',
    describeRoute({
      operationId: 'SeasonTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SeasonTeamSchema)) } },
          description: '',
        },
      },
      summary: 'Season Teams',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      operationId: 'Standings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(StandingSchema)) } },
          description: '',
        },
      },
      summary: 'Standings',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByDate/:date',
    describeRoute({
      operationId: 'TeamGameStatsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamGameSchema)) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:roundid',
    describeRoute({
      operationId: 'TeamSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Team Season Stats',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Teams',
    describeRoute({
      operationId: 'Teams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSchema)) } },
          description: '',
        },
      },
      summary: 'Teams',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingScheduleByPlayer/:playerid',
    describeRoute({
      operationId: 'UpcomingScheduleByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GameSchema)) } },
          description: '',
        },
      },
      summary: 'Upcoming Schedule By Player',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Venues',
    describeRoute({
      operationId: 'Venues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VenueSchema)) } },
          description: '',
        },
      },
      summary: 'Venues',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
