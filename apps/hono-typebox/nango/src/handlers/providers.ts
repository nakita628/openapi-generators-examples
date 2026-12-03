import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const providersHandler = new Hono()
  .get('/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/providers/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:provider/templates',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
