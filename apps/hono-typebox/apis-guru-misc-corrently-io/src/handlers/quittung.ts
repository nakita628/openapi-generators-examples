import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const quittungHandler = new Hono()
  .post(
    '/quittung/commit',
    tbValidator('json', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/create',
    tbValidator('json', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/prepare',
    tbValidator('json', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tse',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsedata',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsesignature',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quittung/zugferd',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
