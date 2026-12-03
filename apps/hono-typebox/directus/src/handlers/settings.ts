import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/settings', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
