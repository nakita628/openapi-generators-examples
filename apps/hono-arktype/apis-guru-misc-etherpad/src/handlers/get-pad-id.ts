import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPadIdHandler = new Hono()
  .get('/getPadID', sValidator('query', type({ 'roID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getPadID', sValidator('query', type({ 'roID?': 'string' })), (c) => { throw new Error('Not implemented') })
