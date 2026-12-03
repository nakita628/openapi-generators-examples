import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsRemoveGroupHandler = new Hono().post(
  '/collections.remove_group',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection',
        }),
        groupId: Schema.String.check(Schema.isUUID()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
