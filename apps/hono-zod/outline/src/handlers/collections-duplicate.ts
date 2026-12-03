import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsDuplicateHandler = new Hono().post(
  '/collections.duplicate',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection to duplicate.' }),
      name: z
        .string()
        .max(100)
        .meta({
          description:
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
