import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const lookupHandler = new Hono()
  .post(
    '/lookup',
    tbValidator(
      'query',
      Type.Object({
        type: Type.String(),
        number: Type.Array(Type.String()),
        json: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/cnam',
    tbValidator('query', Type.Object({ number: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/format',
    tbValidator('query', Type.Object({ number: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/hlr',
    tbValidator('query', Type.Object({ number: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/mnp',
    tbValidator(
      'query',
      Type.Object({ number: Type.Array(Type.String()), json: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
