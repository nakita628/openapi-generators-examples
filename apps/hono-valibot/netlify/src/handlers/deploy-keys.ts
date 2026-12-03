import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deployKeysHandler = new Hono()
  .get('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .post('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .get('/deploy_keys/:key_id', sValidator('param', v.object({ key_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/deploy_keys/:key_id', sValidator('param', v.object({ key_id: v.string() })), (c) => { throw new Error('Not implemented') })
