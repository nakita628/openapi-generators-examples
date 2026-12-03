import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get('/anything', (c) => { throw new Error('Not implemented') })
  .put(
    '/anything',
    tbValidator('header', Type.Object({ content: Type.Optional(Type.Array(SalesLineSchema)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    tbValidator('json', Type.Object({ circular: Type.Optional(OffsetSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
