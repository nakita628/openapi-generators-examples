import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DfsSlateSchema, PlayerSchema, PlayerGameProjectionSchema } from '../components'

export const formatHandler = new Hono()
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
      summary: 'Dfs Slates By Date',
    }),
    validator('param', type({ format: "'json' | 'xml'", date: 'string' })),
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
          content: { 'application/json': { schema: resolver(type(PlayerSchema).array()) } },
          description: '',
        },
      },
      summary: 'Injured Players By Competition',
    }),
    validator('param', type({ format: "'xml' | 'json'", competition: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByCompetition/:competition/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByCompetitionWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
    }),
    validator('param', type({ format: "'xml' | 'json'", competition: 'string', date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByDateWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      operationId: 'ProjectedPlayerGameStatsByPlayerWDfsSalaries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/UpcomingDfsSlatesByCompetition/:competitionId',
    describeRoute({
      operationId: 'UpcomingDfsSlatesByCompetition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DfsSlateSchema).array()) } },
          description: '',
        },
      },
      summary: 'Upcoming Dfs Slates By Competition',
    }),
    validator('param', type({ format: "'json' | 'xml'", competitionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
