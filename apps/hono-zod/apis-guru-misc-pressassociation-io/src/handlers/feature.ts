import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const featureHandler = new Hono()
  .get(
    '/feature',
    sValidator(
      'query',
      z.object({
        type: z.string().default('netflix-monthly').exactOptional(),
        date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        start: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        end: z.string().regex(/date/).default('2018-10-15').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feature/:featureId', sValidator('param', z.object({ featureId: z.string() })), (c) => { throw new Error('Not implemented') })
