import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const binHandler = new Hono().get(
  '/:bin',
  tbValidator('param', Type.Object({ bin: Type.String() })),
  tbValidator('query', Type.Object({ api_key: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
