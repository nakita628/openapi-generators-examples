import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsRestoreHandler = new Hono().post(
  '/documents.restore',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      collectionId: z
        .uuid()
        .meta({ description: 'Identifier for the collection to restore the document to.' })
        .exactOptional(),
      revisionId: z
        .uuid()
        .meta({ description: 'Identifier for the revision to restore to.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
