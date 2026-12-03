import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocSchemaPostSchema, DocSchemaPutSchema } from '../components'

export const docsHandler = new Hono()
  .get(
    '/docs/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/docs/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    sValidator('json', DocSchemaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/:slug/production',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs',
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    sValidator('json', DocSchemaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    sValidator('query', z.object({ search: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
