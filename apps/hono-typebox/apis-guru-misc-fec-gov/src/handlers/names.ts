import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const namesHandler = new Hono()
  .get(
    '/names/audit_candidates/',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        q: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/audit_committees/',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        q: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/candidates/',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        q: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/committees/',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        q: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
