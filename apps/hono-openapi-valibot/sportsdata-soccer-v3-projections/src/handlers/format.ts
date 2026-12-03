import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DfsSlateSchema, PlayerSchema, PlayerGameProjectionSchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    describeRoute({
      operationId: 'DfsSlatesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'Dfs Slates By Date',
    }),
    validator('param', v.object({ format: v.picklist(['json', 'xml']), date: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerSchema)) } },
          description: '',
        },
      },
      summary: 'Injured Players By Competition',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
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
            'application/json': { schema: resolver(v.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competition: v.string(),
        date: v.string(),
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
            'application/json': { schema: resolver(v.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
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
            'application/json': { schema: resolver(v.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        date: v.string(),
        playerid: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(DfsSlateSchema)) } },
          description: '',
        },
      },
      summary: 'Upcoming Dfs Slates By Competition',
    }),
    validator(
      'param',
      v.object({ format: v.picklist(['json', 'xml']), competitionId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
