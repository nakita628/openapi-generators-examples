import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tagGroupsHandler = new Hono()
  .get('/tag_groups/:id.json', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tag_groups/:id.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
