import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DfsSlateSchema, PlayerGameProjectionSchema } from '../components'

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
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByDate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    describeRoute({
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerGameProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
