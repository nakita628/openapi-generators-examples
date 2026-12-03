import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DfsSlateSchema,
  PlayerSchema,
  PlayerGameProjectionSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/DepthCharts',
    describeRoute({
      description: 'This endpoint provides a depth chart for each NBA team.',
      operationId: 'DepthCharts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamDepthChartSchema)) } },
          description: '',
        },
      },
      summary: 'Depth Charts',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'DFS Slates by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured NBA players, along with injury details.',
      operationId: 'InjuredPlayers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Injured Players',
    }),
    validator('param', z.object({ format: z.enum(['XML', 'JSON']).default('XML') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByDateWInjuriesDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalaries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerGameProjectionSchema) } },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerSeasonProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByPlayer/:season/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerSeasonProjectionSchema) } },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats by Player',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStatsByTeam/:season/:team',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsByTeam',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerSeasonProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats by Team',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/StartingLineupsByDate/:date',
    describeRoute({
      description:
        'This endpoint provides the projected & confirmed starting lineups for NBA games on a given date.',
      operationId: 'StartingLineupsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(StartingLineupsSchema)) } },
          description: '',
        },
      },
      summary: 'Starting Lineups by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
