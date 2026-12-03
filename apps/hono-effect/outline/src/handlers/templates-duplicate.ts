import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        }),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Override the title of the duplicated template.' }),
        ),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
