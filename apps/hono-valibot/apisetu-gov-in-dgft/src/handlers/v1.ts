import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  sValidator('param', v.object({ iec: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
