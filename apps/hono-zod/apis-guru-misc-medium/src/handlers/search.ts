import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    sValidator('query', z.object({ query: z.string().meta({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/lists?query=:query',
    sValidator(
      'query',
      z.object({ query: z.string().meta({ examples: ['artificial intelligence'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/publications?query=:query',
    sValidator('query', z.object({ query: z.string().meta({ examples: ['mental health'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/tags?query=:query',
    sValidator('query', z.object({ query: z.string().meta({ examples: ['blockchain'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/users?query=:query',
    sValidator('query', z.object({ query: z.string().meta({ examples: ['data engineer'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
