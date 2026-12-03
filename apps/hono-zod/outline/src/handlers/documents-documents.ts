import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsDocumentsHandler = new Hono().post(
  '/documents.documents',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
