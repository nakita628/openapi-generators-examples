import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const linesHandler = new Hono()
  .get('/lines', (c) => { throw new Error('Not implemented') })
  .get('/lines/:line/services', sValidator('param', type({ line: 'string' })), (c) => { throw new Error('Not implemented') })
