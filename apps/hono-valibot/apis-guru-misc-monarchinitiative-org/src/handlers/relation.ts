import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    sValidator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    sValidator('param', v.object({ subject_category: v.string(), object_category: v.string() })),
    sValidator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    sValidator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    sValidator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
