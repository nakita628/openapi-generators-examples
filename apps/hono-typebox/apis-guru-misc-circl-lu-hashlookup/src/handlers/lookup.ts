import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const lookupHandler = new Hono()
  .get('/lookup/md5/:md5', tbValidator('param', Type.Object({ md5: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/lookup/sha1/:sha1', tbValidator('param', Type.Object({ sha1: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/sha256/:sha256',
    tbValidator('param', Type.Object({ sha256: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
