import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      description: 'Areas (Countries)',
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
      description: 'Games by Date',
      operationId: 'BoxScore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BoxScoreSchema)) } },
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
      description: 'Games by Date',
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
    '/:format/Champions',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Champions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChampionSchema)) } },
          description: '',
        },
      },
      summary: 'Champions',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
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
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competitionid: v.string(),
      }),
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
    '/:format/GamesByDate/:date',
    describeRoute({
      description: 'Games by Date',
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
      description: 'Memberships (Historical)',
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
    '/:format/HistoricalMembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Historical)',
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
    '/:format/Items',
    describeRoute({
      description: 'Competitions (Leagues)',
      operationId: 'Items',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ItemSchema)) } },
          description: '',
        },
      },
      summary: 'Items',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/MembershipsByTeam/:teamid',
    describeRoute({
      description: 'Memberships by Team (Active)',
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
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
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
      description: 'Players by Team',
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
    '/:format/Schedule/:roundid',
    describeRoute({
      description: 'Schedule',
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
      description: 'Season Teams',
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
    '/:format/Spells',
    describeRoute({
      description: 'Areas (Countries)',
      operationId: 'Spells',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SpellSchema)) } },
          description: '',
        },
      },
      summary: 'Spells',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Standings/:roundid',
    describeRoute({
      description: 'Standings',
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
    '/:format/Teams',
    describeRoute({
      description: 'Teams',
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
    '/:format/Venues',
    describeRoute({
      description: 'Venues',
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
