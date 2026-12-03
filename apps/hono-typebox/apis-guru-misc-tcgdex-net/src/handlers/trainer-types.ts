import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const trainerTypesHandler = new Hono()
  .get('/trainer-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainer-types/:trainer-type',
    tbValidator('param', Type.Object({ 'trainer-type': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
