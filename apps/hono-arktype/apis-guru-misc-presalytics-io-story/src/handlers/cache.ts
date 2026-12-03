import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CachePostRequestSchema } from '../components'

export const cacheHandler = new Hono()
  .post('/cache', sValidator('json', CachePostRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/cache/:nonce', sValidator('param', type({ nonce: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
