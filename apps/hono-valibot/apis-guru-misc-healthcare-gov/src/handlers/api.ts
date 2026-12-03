import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
