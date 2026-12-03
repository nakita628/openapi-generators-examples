import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const licensesHandler = new Hono().get(
  '/licenses',
  sValidator(
    'header',
    z.object({
      accept: z.string().default('application/vnd.pagerduty+json;version=2'),
      'content-type': z.literal('application/json').default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
