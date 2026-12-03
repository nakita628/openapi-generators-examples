import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        })
        .exactOptional(),
      shareId: z
        .uuid()
        .meta({
          description:
            'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
