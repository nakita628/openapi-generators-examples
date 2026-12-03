import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsDeleteHandler = new Hono().post(
  '/pins.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the pin.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
