import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const formatHandler = new Hono()
  .get(
    '/:format/ActiveMemberships',
    describeRoute({
      description: 'Memberships (Active)',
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
      description: 'Areas (Countries)',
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
    '/:format/BoxScore/:gameid',
    describeRoute({
      description: 'Games by Date',
      operationId: 'BoxScore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BoxScoreSchema).array()) } },
          description: '',
        },
      },
      summary: 'Box Score',
    }),
    validator('param', type({ format: "'xml' | 'json'", gameid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/BoxScores/:date',
    describeRoute({
      description: 'Games by Date',
      operationId: 'BoxScoresByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BoxScoreSchema).array()) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Champions',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Champions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ChampionSchema).array()) } },
          description: '',
        },
      },
      summary: 'Champions',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CompetitionDetails/:competitionid',
    describeRoute({
      description: 'Competition Fixtures (League Details)',
      operationId: 'CompetitionFixturesLeagueDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CompetitionDetailSchema) } },
          description: '',
        },
      },
      summary: 'Competition Fixtures (League Details)',
    }),
    validator('param', type({ format: "'xml' | 'json'", competitionid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Competitions',
    describeRoute({
      description: 'Competitions (Leagues)',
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
      description: 'Games by Date',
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
      description: 'Memberships (Historical)',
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
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Historical)',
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
    '/:format/Items',
    describeRoute({
      description: 'Competitions (Leagues)',
      operationId: 'Items',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ItemSchema).array()) } },
          description: '',
        },
      },
      summary: 'Items',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Active)',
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
      description: 'Player',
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
      description: 'Players',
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
      description: 'Players by Team',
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
    '/:format/Schedule/:roundid',
    describeRoute({
      description: 'Schedule',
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
      description: 'Season Teams',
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
    '/:format/Spells',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Spells',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SpellSchema).array()) } },
          description: '',
        },
      },
      summary: 'Spells',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      description: 'Standings',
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
    '/:format/Teams',
    describeRoute({
      description: 'Teams',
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
    '/:format/Venues',
    describeRoute({
      description: 'Venues',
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
