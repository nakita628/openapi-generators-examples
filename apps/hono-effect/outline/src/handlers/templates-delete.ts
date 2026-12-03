import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const templatesDeleteHandler = new Hono().post(
  '/templates.delete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
