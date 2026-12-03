import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesRestoreHandler = new Hono().post(
  '/templates.restore',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
