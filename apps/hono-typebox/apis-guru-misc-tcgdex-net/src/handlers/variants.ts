import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const variantsHandler = new Hono()
  .get('/variants', (c) => { throw new Error('Not implemented') })
  .get(
    '/variants/:variant',
    tbValidator('param', Type.Object({ variant: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
