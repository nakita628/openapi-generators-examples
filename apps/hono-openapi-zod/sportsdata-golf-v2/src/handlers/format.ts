import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    describeRoute({
      operationId: 'DfsSlates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'DFS Slates',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries',
    describeRoute({
      operationId: 'Injuries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(InjurySchema)) } },
          description: '',
        },
      },
      summary: 'Injuries',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuriesByHistorical',
    describeRoute({
      operationId: 'InjuriesHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(InjurySchema)) } },
          description: '',
        },
      },
      summary: 'Injuries (Historical)',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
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
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    describeRoute({
      operationId: 'News',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    describeRoute({
      operationId: 'NewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'NewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News by Player',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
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
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonStatsWWorldGolfRankings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Player Season Stats (w/ World Golf Rankings)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerTournamentProjectionStats/:tournamentid',
    describeRoute({
      operationId: 'PlayerTournamentProjectedStatsWDraftkingsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerTournamentProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
    ),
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
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        tournamentid: z.string(),
        playerid: z.string(),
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
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Players',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TournamentSchema)) } },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments/:season',
    describeRoute({
      operationId: 'ScheduleBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TournamentSchema)) } },
          description: '',
        },
      },
      summary: 'Schedule by Season',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
