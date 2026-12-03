import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  sValidator('param', z.object({ facets: z.string().nullable().default('/') })),
  sValidator(
    'query',
    z.object({
      query: z.string().exactOptional(),
      locale: z.string().nullable().exactOptional(),
      hideUnavailableItems: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
