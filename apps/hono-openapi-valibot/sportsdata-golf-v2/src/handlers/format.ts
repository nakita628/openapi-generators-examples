import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByTournament/:tournamentid',
    describeRoute({
      operationId: 'DfsSlates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'DFS Slates',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Injuries',
    describeRoute({
      operationId: 'Injuries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InjurySchema)) } },
          description: '',
        },
      },
      summary: 'Injuries',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuriesByHistorical',
    describeRoute({
      operationId: 'InjuriesHistorical',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InjurySchema)) } },
          description: '',
        },
      },
      summary: 'Injuries (Historical)',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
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
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/News',
    describeRoute({
      operationId: 'News',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByDate/:date',
    describeRoute({
      operationId: 'NewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/NewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'NewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'News by Player',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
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
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonStats/:season',
    describeRoute({
      operationId: 'PlayerSeasonStatsWWorldGolfRankings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayerSeasonSchema)) } },
          description: '',
        },
      },
      summary: 'Player Season Stats (w/ World Golf Rankings)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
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
            'application/json': { schema: resolver(v.array(PlayerTournamentProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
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
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
        playerid: v.string(),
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
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments',
    describeRoute({
      operationId: 'Schedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TournamentSchema)) } },
          description: '',
        },
      },
      summary: 'Schedule',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/Tournaments/:season',
    describeRoute({
      operationId: 'ScheduleBySeason',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TournamentSchema)) } },
          description: '',
        },
      },
      summary: 'Schedule by Season',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
