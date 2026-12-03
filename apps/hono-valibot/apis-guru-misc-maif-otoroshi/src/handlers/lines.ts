import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const linesHandler = new Hono()
  .get('/lines', (c) => { throw new Error('Not implemented') })
  .get('/lines/:line/services', sValidator('param', v.object({ line: v.string() })), (c) => { throw new Error('Not implemented') })
