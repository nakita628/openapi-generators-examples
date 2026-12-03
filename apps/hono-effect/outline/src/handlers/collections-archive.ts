import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsArchiveHandler = new Hono().post(
  '/collections.archive',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the collection.',
        }),
        reason: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ).annotate({
            description:
              'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
