import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatQueryPostInputBodySchema } from '../components'

export const formatQueryHandler = new Hono()
  .get('/format_query', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/format_query', sValidator('form', FormatQueryPostInputBodySchema), (c) => { throw new Error('Not implemented') })
