import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const fileOperationsRedirectHandler = new Hono().post(
  '/fileOperations.redirect',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the file operation.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
