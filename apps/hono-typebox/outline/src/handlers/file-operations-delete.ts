import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const fileOperationsDeleteHandler = new Hono().post(
  '/fileOperations.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the file operation.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
