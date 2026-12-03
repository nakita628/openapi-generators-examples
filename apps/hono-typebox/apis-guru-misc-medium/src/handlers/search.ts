import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    tbValidator('query', Type.Object({ query: Type.String({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/lists?query=:query',
    tbValidator(
      'query',
      Type.Object({ query: Type.String({ examples: ['artificial intelligence'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/publications?query=:query',
    tbValidator('query', Type.Object({ query: Type.String({ examples: ['mental health'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/tags?query=:query',
    tbValidator('query', Type.Object({ query: Type.String({ examples: ['blockchain'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/users?query=:query',
    tbValidator('query', Type.Object({ query: Type.String({ examples: ['data engineer'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
