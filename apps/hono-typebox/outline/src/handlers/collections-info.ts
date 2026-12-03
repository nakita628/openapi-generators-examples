import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsInfoHandler = new Hono().post(
  '/collections.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
