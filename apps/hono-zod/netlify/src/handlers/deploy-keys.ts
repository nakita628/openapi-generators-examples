import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deployKeysHandler = new Hono()
  .get('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .post('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .get('/deploy_keys/:key_id', sValidator('param', z.object({ key_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/deploy_keys/:key_id', sValidator('param', z.object({ key_id: z.string() })), (c) => { throw new Error('Not implemented') })
