import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesDeleteHandler = new Hono().post(
  '/templates.delete',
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
