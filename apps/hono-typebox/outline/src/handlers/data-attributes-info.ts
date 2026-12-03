import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dataAttributesInfoHandler = new Hono().post(
  '/dataAttributes.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the data attribute.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
