import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formsHandler = new Hono()
  .get(
    '/forms',
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    tbValidator('param', Type.Object({ form_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
