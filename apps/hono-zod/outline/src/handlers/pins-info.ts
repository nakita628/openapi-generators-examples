import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  sValidator(
    'json',
    z.object({
      documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
