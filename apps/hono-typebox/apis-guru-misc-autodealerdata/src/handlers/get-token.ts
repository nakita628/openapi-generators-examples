import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getTokenHandler = new Hono()
  .get(
    '/getToken',
    tbValidator('query', Type.Object({ apiID: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getToken',
    tbValidator('query', Type.Object({ apiID: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
