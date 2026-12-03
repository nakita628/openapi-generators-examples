import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  sValidator('query', v.object({ keyid: v.string(), getListeNoire: v.literal('1') })),
  (c) => { throw new Error('Not implemented') },
)
