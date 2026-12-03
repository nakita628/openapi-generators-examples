import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsInfoHandler = new Hono().post(
  '/groups.info',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the group.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
