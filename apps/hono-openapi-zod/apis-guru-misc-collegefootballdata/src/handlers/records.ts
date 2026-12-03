import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TeamRecordSchema } from '../components'

export const recordsHandler = new Hono().get(
  '/records',
  describeRoute({
    description: 'Get team records by year',
    operationId: 'getTeamRecords',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(TeamRecordSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team records',
    tags: ['games'],
  }),
  validator(
    'query',
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
