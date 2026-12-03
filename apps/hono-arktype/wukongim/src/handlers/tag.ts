import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get('/tag', sValidator('query', type({ tag: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/tag/remove', sValidator('json', TagRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
