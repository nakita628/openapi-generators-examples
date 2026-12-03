import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const themesHandler = new Hono()
  .get('/themes', (c) => { throw new Error('Not implemented') })
  .get('/themes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
