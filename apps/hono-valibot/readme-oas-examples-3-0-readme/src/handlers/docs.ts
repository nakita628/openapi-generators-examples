import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocSchemaPostSchema, DocSchemaPutSchema } from '../components'

export const docsHandler = new Hono()
  .get(
    '/docs/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/docs/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    sValidator('json', DocSchemaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/:slug/production',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs',
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    sValidator('json', DocSchemaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    sValidator('query', v.object({ search: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
