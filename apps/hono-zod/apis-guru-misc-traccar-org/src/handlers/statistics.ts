import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statisticsHandler = new Hono().get(
  '/statistics',
  sValidator(
    'query',
    z.object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
