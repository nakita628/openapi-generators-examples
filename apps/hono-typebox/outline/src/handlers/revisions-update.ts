import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
      name: Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The name of the revision, or `null` to remove an existing name.',
        }),
        Type.Null(),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
