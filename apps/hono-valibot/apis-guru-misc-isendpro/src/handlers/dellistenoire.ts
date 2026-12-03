import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  sValidator(
    'query',
    v.object({ keyid: v.string(), delListeNoire: v.literal('1'), num: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
