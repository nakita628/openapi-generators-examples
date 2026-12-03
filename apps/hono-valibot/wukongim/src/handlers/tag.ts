import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get('/tag', sValidator('query', v.object({ tag: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/tag/remove', sValidator('json', TagRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
