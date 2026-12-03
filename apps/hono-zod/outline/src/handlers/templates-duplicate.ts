import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        }),
      title: z
        .string()
        .meta({ description: 'Override the title of the duplicated template.' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
