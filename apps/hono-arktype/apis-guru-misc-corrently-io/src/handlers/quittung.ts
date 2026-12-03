import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const quittungHandler = new Hono()
  .post('/quittung/commit', sValidator('json', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quittung/create', sValidator('json', type({ 'email?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quittung/prepare', sValidator('json', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quittung/tse', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quittung/tsedata', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/quittung/tsesignature', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/quittung/zugferd', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
