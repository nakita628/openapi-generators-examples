import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const starsUpdateHandler = new Hono().post(
  '/stars.update',
  tbValidator('json', Type.Object({ id: Type.String({ format: 'uuid' }), index: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
