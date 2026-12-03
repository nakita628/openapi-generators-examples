import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  InjurySchema,
  LeaderboardSchema,
  NewsSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  PlayerTournamentSchema,
  PlayerTournamentProjectionSchema,
  SeasonSchema,
  TournamentSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/CurrentSeason',
    describeRoute({
      operationId: 'CurrentSeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeasonSchema) } },
          description: '',
        },
      },
      summary: 'Current Season',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    describeRoute({
      operationId: 'DfsSlates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DfsSlateSchema).array()) } },
          description: '',
        },
      },
      summary: 'DFS Slates',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", tournamentid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries',
    describeRoute({
      operationId: 'Injuries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(InjurySchema).array()) } },
          description: '',
        },
      },
      summary: 'Injuries',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuriesByHistorical',
    describeRoute({
      operationId: 'InjuriesHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(InjurySchema).array()) } },
          description: '',
        },
      },
      summary: 'Injuries (Historical)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Leaderboard/:tournamentid',
    describeRoute({
      operationId: 'Leaderboard',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardSchema) } },
          description: '',
        },
      },
      summary: 'Leaderboard',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", tournamentid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    describeRoute({
      operationId: 'News',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'News',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    describeRoute({
      operationId: 'NewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'News by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'NewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'News by Player',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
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
    validator('param', type({ format: "'XML' | 'JSON'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonStatsWWorldGolfRankings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerSeasonSchema).array()) } },
          description: '',
        },
      },
      summary: 'Player Season Stats (w/ World Golf Rankings)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    describeRoute({
      operationId: 'PlayerTournamentProjectedStatsWDraftkingsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(PlayerTournamentProjectionSchema).array()),
            },
          },
          description: '',
        },
      },
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", tournamentid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid',
    describeRoute({
      operationId: 'PlayerTournamentStatsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerTournamentSchema) } },
          description: '',
        },
      },
      summary: 'Player Tournament Stats By Player',
    }),
    validator(
      'param',
      type({ format: "'XML' | 'JSON'", tournamentid: 'string', playerid: 'string' }),
    ),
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
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TournamentSchema).array()) } },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments/:season',
    describeRoute({
      operationId: 'ScheduleBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TournamentSchema).array()) } },
          description: '',
        },
      },
      summary: 'Schedule by Season',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
