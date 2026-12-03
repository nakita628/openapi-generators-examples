import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const versionHandler = new Hono().get(
  '/:version',
  sValidator('param', v.object({ version: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
