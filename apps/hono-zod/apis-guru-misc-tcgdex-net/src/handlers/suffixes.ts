import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const suffixesHandler = new Hono()
  .get('/suffixes', (c) => { throw new Error('Not implemented') })
  .get('/suffixes/:suffix', sValidator('param', z.object({ suffix: z.string() })), (c) => { throw new Error('Not implemented') })
