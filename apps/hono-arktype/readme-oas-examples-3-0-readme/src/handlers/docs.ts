import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DocSchemaPostSchema, DocSchemaPutSchema } from '../components'

export const docsHandler = new Hono()
  .get(
    '/docs/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/docs/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    sValidator('json', DocSchemaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/:slug/production',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs',
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    sValidator('json', DocSchemaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    sValidator('query', type({ search: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
