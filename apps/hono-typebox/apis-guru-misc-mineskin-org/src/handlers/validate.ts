import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
