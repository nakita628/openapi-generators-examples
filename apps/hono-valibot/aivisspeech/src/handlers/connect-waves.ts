import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  sValidator('json', v.array(v.string())),
  (c) => { throw new Error('Not implemented') },
)
