import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const labelHandler = new Hono()
  .get('/label/templates', (c) => { throw new Error('Not implemented') })
  .get('/label/templates/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
