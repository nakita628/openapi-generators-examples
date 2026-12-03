import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/scans',
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String()), per_page: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/scans/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/scans/:id/files/:file_id',
    tbValidator('param', Type.Object({ id: Type.String(), file_id: Type.String() })),
    tbValidator('query', Type.Object({ per_page: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
