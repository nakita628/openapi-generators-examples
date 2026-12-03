import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CachePostRequestSchema } from '../components'

export const cacheHandler = new Hono()
  .post('/cache', sValidator('json', CachePostRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/cache/:nonce', sValidator('param', z.object({ nonce: z.uuid() })), (c) => { throw new Error('Not implemented') })
