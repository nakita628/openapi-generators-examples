import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ParseQueryPostInputBodySchema } from '../components'

export const parseQueryHandler = new Hono()
  .get('/parse_query', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/parse_query', sValidator('form', ParseQueryPostInputBodySchema), (c) => { throw new Error('Not implemented') })
