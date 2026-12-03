import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      }),
      title: Type.Optional(
        Type.String({ description: 'Override the title of the duplicated template.' }),
      ),
      collectionId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
