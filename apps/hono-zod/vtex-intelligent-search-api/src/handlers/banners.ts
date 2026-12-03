import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  sValidator('param', z.object({ facets: z.string().nullable().default('/') })),
  sValidator(
    'query',
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
