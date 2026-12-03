import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get('/tag', tbValidator('query', Type.Object({ tag: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/tag/remove', tbValidator('json', TagRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
