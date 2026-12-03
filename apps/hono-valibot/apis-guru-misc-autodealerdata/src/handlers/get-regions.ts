import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  sValidator('query', v.object({ jwt: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
