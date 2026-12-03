import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'" })),
    (c) => { throw new Error('Not implemented') },
  )
