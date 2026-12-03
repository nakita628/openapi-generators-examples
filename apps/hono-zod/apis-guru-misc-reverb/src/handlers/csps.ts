import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cspsHandler = new Hono()
  .get('/csps', (c) => { throw new Error('Not implemented') })
  .get('/csps/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/csps/find',
    sValidator(
      'query',
      z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/csps/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
