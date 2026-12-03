import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamHandler = new Hono().get(
  '/team/:teamname',
  sValidator('param', v.object({ teamname: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
