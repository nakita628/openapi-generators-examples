import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    sValidator('param', v.object({ source: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/identifier/prefixes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/identifier/prefixes/contract/:uri',
    sValidator('param', v.object({ uri: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/expand/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
