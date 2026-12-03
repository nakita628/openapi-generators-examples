import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  sValidator(
    'json',
    z.object({
      documentId: z
        .string()
        .meta({
          description:
            'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        })
        .exactOptional(),
      collectionId: z.uuid().exactOptional(),
      index: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
