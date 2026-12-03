import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      description: 'Areas (Countries)',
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
    '/:format/BoxScore/:gameid',
    describeRoute({
      description: 'Games by Date',
      operationId: 'BoxScore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Score',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }),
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
          content: { 'application/json': { schema: resolver(z.array(BoxScoreSchema)) } },
          description: '',
        },
      },
      summary: 'Box Scores by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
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
          content: { 'application/json': { schema: resolver(z.array(ChampionSchema)) } },
          description: '',
        },
      },
      summary: 'Champions',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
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
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competitionid: z.string() }),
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
      description: 'Games by Date',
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
      description: 'Memberships (Historical)',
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
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Historical)',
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
    '/:format/Items',
    describeRoute({
      description: 'Competitions (Leagues)',
      operationId: 'Items',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ItemSchema)) } },
          description: '',
        },
      },
      summary: 'Items',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Active)',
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
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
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
      description: 'Players by Team',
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
    '/:format/Schedule/:roundid',
    describeRoute({
      description: 'Schedule',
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
      description: 'Season Teams',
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
    '/:format/Spells',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Spells',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SpellSchema)) } },
          description: '',
        },
      },
      summary: 'Spells',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      description: 'Standings',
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
    '/:format/Teams',
    describeRoute({
      description: 'Teams',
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
    '/:format/Venues',
    describeRoute({
      description: 'Venues',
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
