import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PlayerSchema } from '../components'

export const rosterHandler = new Hono().get(
  '/roster',
  describeRoute({
    description: 'Roster data',
    operationId: 'getRoster',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(PlayerSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team rosters',
    tags: ['teams'],
  }),
  validator(
    'query',
    z.object({
      team: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2009),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
