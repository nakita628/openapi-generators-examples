import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DfsSlateSchema, PlayerGameProjectionSchema } from '../components'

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
    '/:format/PlayerGameProjectionStatsByDate/:date',
    describeRoute({
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByDate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Date',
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
      description: 'Projected Player Game Stats by Date',
      operationId: 'ProjectedPlayerGameStatsByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PlayerGameProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Projected Player Game Stats by Player',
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
