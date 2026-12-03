import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DfsSlateSchema, PlayerSchema, PlayerGameProjectionSchema } from '../components'

export const formatHandler = new Hono()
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
      summary: 'Dfs Slates By Date',
    }),
    validator('param', z.object({ format: z.enum(['json', 'xml']), date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/InjuredPlayers/:competition',
    describeRoute({
      description:
        'This endpoint provides all currently injured soccer players by competition, along with injury details.',
      operationId: 'InjuredPlayersByCompetition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Injured Players By Competition',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByCompetition/:competition/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByCompetitionWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByDateWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        playerid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    describeRoute({
      operationId: 'UpcomingDfsSlatesByCompetition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'Upcoming Dfs Slates By Competition',
    }),
    validator('param', z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
