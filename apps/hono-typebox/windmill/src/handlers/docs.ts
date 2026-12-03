import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const docsHandler = new Hono()
  .get('/docs/search', tbValidator('query', Type.Object({ query: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/docs/page',
    tbValidator(
      'query',
      Type.Object({ url: Type.String(), section: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
