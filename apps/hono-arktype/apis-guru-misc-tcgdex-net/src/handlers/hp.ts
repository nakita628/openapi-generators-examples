import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hpHandler = new Hono()
  .get('/hp', (c) => { throw new Error('Not implemented') })
  .get('/hp/:hp', sValidator('param', type({ hp: 'string' })), (c) => { throw new Error('Not implemented') })
