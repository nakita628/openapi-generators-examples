import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    tbValidator('param', Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    tbValidator('param', Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    tbValidator('param', Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    tbValidator('param', Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    tbValidator('param', Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    tbValidator('param', Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
