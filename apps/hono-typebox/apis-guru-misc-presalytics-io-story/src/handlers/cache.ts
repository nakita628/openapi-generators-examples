import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CachePostRequestSchema } from '../components'

export const cacheHandler = new Hono()
  .post('/cache', tbValidator('json', CachePostRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cache/:nonce',
    tbValidator('param', Type.Object({ nonce: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
