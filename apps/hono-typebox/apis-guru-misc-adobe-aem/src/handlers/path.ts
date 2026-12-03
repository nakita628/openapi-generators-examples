import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    tbValidator('param', Type.Object({ path: Type.String() })),
    tbValidator('query', Type.Object({ 'jcr:primaryType': Type.String(), ':name': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    tbValidator('param', Type.Object({ path: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    tbValidator('param', Type.Object({ path: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ':operation': Type.Optional(Type.String()),
        deleteAuthorizable: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    tbValidator('param', Type.Object({ path: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    tbValidator('param', Type.Object({ path: Type.String(), name: Type.String() })),
    tbValidator('query', Type.Object({ addMembers: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
