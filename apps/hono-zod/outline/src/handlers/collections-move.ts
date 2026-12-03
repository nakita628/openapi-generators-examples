import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
      index: z
        .string()
        .meta({
          description:
            'The fractional index to move the collection to, used for ordering in the sidebar.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
