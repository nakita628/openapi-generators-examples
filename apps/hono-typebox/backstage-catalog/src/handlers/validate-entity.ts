import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  tbValidator(
    'json',
    Type.Object({ location: Type.String(), entity: Type.Record(Type.String(), Type.Any()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
