import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  sValidator('query', z.object({ number: z.string(), 'country-code': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
