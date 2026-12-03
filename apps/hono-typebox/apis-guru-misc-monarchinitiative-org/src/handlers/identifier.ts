import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    tbValidator('param', Type.Object({ source: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/identifier/prefixes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/identifier/prefixes/contract/:uri',
    tbValidator('param', Type.Object({ uri: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/expand/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
