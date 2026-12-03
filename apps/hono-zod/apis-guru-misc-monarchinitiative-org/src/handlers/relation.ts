import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    sValidator(
      'query',
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    sValidator('param', z.object({ subject_category: z.string(), object_category: z.string() })),
    sValidator(
      'query',
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    sValidator(
      'query',
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    sValidator(
      'query',
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
