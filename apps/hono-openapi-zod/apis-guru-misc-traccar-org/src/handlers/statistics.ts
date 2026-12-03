import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StatisticsSchema } from '../components'

export const statisticsHandler = new Hono().get(
  '/statistics',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(StatisticsSchema)) } },
        description: 'OK',
      },
    },
    summary: 'Fetch server Statistics',
    tags: ['Statistics'],
  }),
  validator(
    'query',
    z.object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
