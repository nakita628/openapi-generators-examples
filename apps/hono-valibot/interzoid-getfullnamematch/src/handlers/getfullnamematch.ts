import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  sValidator('query', v.object({ license: v.string(), fullname: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
