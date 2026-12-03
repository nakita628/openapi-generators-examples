import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      description: 'Returns Depth Charts for all active MLB teams.',
      operationId: 'DepthCharts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamDepthChartSchema).array()) } },
          description: '',
        },
      },
      summary: 'Depth Charts',
    }),
    validator('param', type({ format: "'XML' | 'JSON'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DfsSlateSchema).array()) } },
          description: '',
        },
      },
      summary: 'DFS Slates by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers',
    describeRoute({
      description:
        'This endpoint provides all currently injured MLB players, along with injury details.',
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
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByDateWInjuriesDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerSeasonProjectionStats/:season',
    describeRoute({
      operationId: 'ProjectedPlayerSeasonStatsWithAdp',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerSeasonProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Season Stats (with ADP)',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/StartingLineupsByDate/:date',
    describeRoute({
      operationId: 'StartingLineupsByDate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(StartingLineupsSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Starting Lineups by Date',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
