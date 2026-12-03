import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get('/info/:entry', sValidator('param', type({ entry: 'string' })), (c) => { throw new Error('Not implemented') })
