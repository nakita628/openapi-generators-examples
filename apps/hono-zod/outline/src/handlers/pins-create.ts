import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  sValidator(
    'json',
    z.object({
      documentId: z
        .string()
        .meta({
          description:
            'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        }),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        })
        .exactOptional(),
      index: z
        .string()
        .meta({ description: 'An optional fractional index to control the position of the pin.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
