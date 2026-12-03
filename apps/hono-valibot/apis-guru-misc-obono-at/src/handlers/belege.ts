import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  sValidator('param', v.object({ belegUuid: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
