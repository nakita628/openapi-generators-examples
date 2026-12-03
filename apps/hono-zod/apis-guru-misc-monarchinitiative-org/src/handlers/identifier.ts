import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    sValidator('param', z.object({ source: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/identifier/prefixes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/identifier/prefixes/contract/:uri',
    sValidator('param', z.object({ uri: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/expand/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
