import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  sValidator('query', type({ keyid: 'string', delListeNoire: "'1'", num: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
