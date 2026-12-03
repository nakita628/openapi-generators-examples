import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  sValidator('query', type({ keyid: 'string', getListeNoire: "'1'" })),
  (c) => { throw new Error('Not implemented') },
)
