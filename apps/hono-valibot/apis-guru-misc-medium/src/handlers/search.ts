import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/lists?query=:query',
    sValidator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/publications?query=:query',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/tags?query=:query',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/users?query=:query',
    sValidator(
      'query',
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
