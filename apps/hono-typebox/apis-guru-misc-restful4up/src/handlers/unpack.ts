import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const unpackHandler = new Hono().post(
  '/unpack',
  tbValidator('form', Type.Object({ file: Type.String({ description: 'file' }) })),
  (c) => { throw new Error('Not implemented') },
)
