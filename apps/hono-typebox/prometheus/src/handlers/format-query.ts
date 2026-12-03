import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FormatQueryPostInputBodySchema } from '../components'

export const formatQueryHandler = new Hono()
  .get('/format_query', tbValidator('query', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/format_query', tbValidator('form', FormatQueryPostInputBodySchema), (c) => { throw new Error('Not implemented') })
