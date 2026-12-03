import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  tbValidator('query', Type.Object({ license: Type.String(), locale: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
