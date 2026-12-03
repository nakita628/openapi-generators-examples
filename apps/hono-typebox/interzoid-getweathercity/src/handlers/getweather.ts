import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getweatherHandler = new Hono().get(
  '/getweather',
  tbValidator(
    'query',
    Type.Object({ license: Type.String(), city: Type.String(), state: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
