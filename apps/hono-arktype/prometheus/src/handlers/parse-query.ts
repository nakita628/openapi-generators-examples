import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ParseQueryPostInputBodySchema } from '../components'

export const parseQueryHandler = new Hono()
  .get('/parse_query', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/parse_query', sValidator('form', ParseQueryPostInputBodySchema), (c) => { throw new Error('Not implemented') })
