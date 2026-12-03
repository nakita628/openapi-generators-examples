import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const retreatsHandler = new Hono()
  .get('/retreats', (c) => { throw new Error('Not implemented') })
  .get('/retreats/:retreat', sValidator('param', type({ retreat: 'string' })), (c) => { throw new Error('Not implemented') })
