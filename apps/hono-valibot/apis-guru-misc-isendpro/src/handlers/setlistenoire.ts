import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  sValidator(
    'query',
    v.object({ keyid: v.string(), setlisteNoire: v.literal('1'), num: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
