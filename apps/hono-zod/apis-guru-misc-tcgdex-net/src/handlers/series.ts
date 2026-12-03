import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const seriesHandler = new Hono()
  .get('/series', (c) => { throw new Error('Not implemented') })
  .get('/series/:serie', sValidator('param', z.object({ serie: z.string() })), (c) => { throw new Error('Not implemented') })
