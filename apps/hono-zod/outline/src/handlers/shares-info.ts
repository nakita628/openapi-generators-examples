import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharesInfoHandler = new Hono().post(
  '/shares.info',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description:
            'Unique identifier for a document. One of id or documentId must be provided.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
