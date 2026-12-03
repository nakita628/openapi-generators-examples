import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ParseQueryPostInputBodySchema } from '../components'

export const parseQueryHandler = new Hono()
  .get('/parse_query', tbValidator('query', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/parse_query', tbValidator('form', ParseQueryPostInputBodySchema), (c) => { throw new Error('Not implemented') })
