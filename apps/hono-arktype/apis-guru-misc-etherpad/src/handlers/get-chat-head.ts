import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getChatHeadHandler = new Hono()
  .get('/getChatHead', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getChatHead', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
