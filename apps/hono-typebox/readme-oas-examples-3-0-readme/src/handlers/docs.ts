import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DocSchemaPostSchema, DocSchemaPutSchema } from '../components'

export const docsHandler = new Hono()
  .get(
    '/docs/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/docs/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    tbValidator('json', DocSchemaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/:slug/production',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs',
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    tbValidator('json', DocSchemaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    tbValidator('query', Type.Object({ search: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
