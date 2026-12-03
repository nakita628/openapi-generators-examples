import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    sValidator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    sValidator('param', type({ subject_category: 'string', object_category: 'string' })),
    sValidator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    sValidator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    sValidator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
