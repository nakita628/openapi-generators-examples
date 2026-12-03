import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConferenceSchema,
  GameSchema,
  PlayerSchema,
  SeasonSchema,
  StadiumSchema,
  TeamSchema,
  TeamGameSchema,
  TeamSeasonSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/AreAnyGamesInProgress',
    describeRoute({
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
      operationId: 'AreGamesInProgress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('boolean')) } },
          description: '',
        },
      },
      summary: 'Are Games In Progress',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeason',
    describeRoute({
      operationId: 'CurrentSeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('number.integer')) } },
          description: '',
        },
      },
      summary: 'Current Season',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeasonDetails',
    describeRoute({
      operationId: 'CurrentSeasonDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeasonSchema) } },
          description: '',
        },
      },
      summary: 'Current Season Details',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentSeasonType',
    describeRoute({
      operationId: 'CurrentSeasontype',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string | null')) } },
          description: '',
        },
      },
      summary: 'Current SeasonType',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/CurrentWeek',
    describeRoute({
      operationId: 'CurrentWeek',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('number.integer | null')) } },
          description: '',
        },
      },
      summary: 'Current Week',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Games/:season',
    describeRoute({
      operationId: 'Schedules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Schedules',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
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
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/GamesByWeek/:season/:week',
    describeRoute({
      operationId: 'GamesByWeek',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Games by Week',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured college football players, along with injury details.',
      operationId: 'InjuredPlayers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Injured Players',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/LeagueHierarchy',
    describeRoute({
      operationId: 'ConferenceHierarchyWithTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ConferenceSchema).array()) } },
          description: '',
        },
      },
      summary: 'Conference Hierarchy (with Teams)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Player/:playerid',
    describeRoute({
      operationId: 'PlayerDetailsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Details By Player',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players',
    describeRoute({
      operationId: 'PlayerDetailsByActive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Details By Active',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Players/:team',
    describeRoute({
      operationId: 'PlayerDetailsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Details by Team',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Stadiums',
    describeRoute({
      operationId: 'Stadiums',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(StadiumSchema).array()) } },
          description: '',
        },
      },
      summary: 'Stadiums',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames',
    describeRoute({
      description: 'Game by game log of total team statistics.',
      operationId: 'TeamGameLogsBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Game Logs By Season',
    }),
    validator(
      'param',
      type({
        format: "'XML' | 'JSON'",
        season: 'string',
        teamid: 'string',
        numberofgames: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamGameStatsByWeek/:season/:week',
    describeRoute({
      operationId: 'TeamGameStatsByWeek',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamGameSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Game Stats by Week',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/TeamSeasonStats/:season',
    describeRoute({
      operationId: 'TeamSeasonStatsStandings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Team Season Stats & Standings',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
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
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
