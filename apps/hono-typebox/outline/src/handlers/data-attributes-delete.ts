import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the data attribute.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
