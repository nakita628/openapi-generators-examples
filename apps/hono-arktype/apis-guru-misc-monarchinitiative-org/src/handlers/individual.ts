import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const individualHandler = new Hono()
  .get('/individual/pedigree/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/individual/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
