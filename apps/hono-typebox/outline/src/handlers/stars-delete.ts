import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const starsDeleteHandler = new Hono().post(
  '/stars.delete',
  tbValidator('json', Type.Object({ id: Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)
