import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get('/tag', sValidator('query', z.object({ tag: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/tag/remove', sValidator('json', TagRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
