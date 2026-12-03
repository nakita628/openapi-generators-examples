import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  sValidator('query', z.object({ jwt: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
