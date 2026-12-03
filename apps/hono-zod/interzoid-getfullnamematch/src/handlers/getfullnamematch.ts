import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  sValidator('query', z.object({ license: z.string(), fullname: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
