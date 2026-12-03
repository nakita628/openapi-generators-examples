import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filtersHandler = new Hono()
  .get(
    '/filters/create',
    sValidator(
      'query',
      z.object({
        base: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        include: z.string().exactOptional(),
        unsafe: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/filters/:filters', sValidator('param', z.object({ filters: z.string() })), (c) => { throw new Error('Not implemented') })
