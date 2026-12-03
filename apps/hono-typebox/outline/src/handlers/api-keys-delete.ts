import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiKeysDeleteHandler = new Hono().post(
  '/apiKeys.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the API key.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
