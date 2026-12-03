import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsUpdateHandler = new Hono().post(
  '/pins.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the pin.' }),
      index: Type.String({ description: 'The fractional index to move the pin to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
