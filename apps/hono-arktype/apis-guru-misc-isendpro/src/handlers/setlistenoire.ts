import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  sValidator('query', type({ keyid: 'string', setlisteNoire: "'1'", num: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
