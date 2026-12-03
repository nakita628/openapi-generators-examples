import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stagesHandler = new Hono()
  .get('/stages', (c) => { throw new Error('Not implemented') })
  .get('/stages/:stage', sValidator('param', type({ stage: 'string' })), (c) => { throw new Error('Not implemented') })
