import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ParseQueryPostInputBodySchema } from '../components'

export const parseQueryHandler = new Hono()
  .get('/parse_query', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/parse_query', sValidator('form', ParseQueryPostInputBodySchema), (c) => { throw new Error('Not implemented') })
