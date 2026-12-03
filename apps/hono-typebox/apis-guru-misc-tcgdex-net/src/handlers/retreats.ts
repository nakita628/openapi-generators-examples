import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const retreatsHandler = new Hono()
  .get('/retreats', (c) => { throw new Error('Not implemented') })
  .get(
    '/retreats/:retreat',
    tbValidator('param', Type.Object({ retreat: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
