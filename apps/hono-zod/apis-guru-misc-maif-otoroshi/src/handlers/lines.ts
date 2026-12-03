import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const linesHandler = new Hono()
  .get('/lines', (c) => { throw new Error('Not implemented') })
  .get('/lines/:line/services', sValidator('param', z.object({ line: z.string() })), (c) => { throw new Error('Not implemented') })
