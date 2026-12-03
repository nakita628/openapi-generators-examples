import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsDuplicateHandler = new Hono().post(
  '/documents.duplicate',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      title: z
        .string()
        .max(100)
        .meta({ description: 'New title for the duplicated document' })
        .exactOptional(),
      recursive: z
        .boolean()
        .meta({ description: 'Whether child documents should also be duplicated' })
        .exactOptional(),
      publish: z
        .boolean()
        .meta({ description: 'Whether the new document should be published' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({ description: 'Identifier for the collection the document should be copied to' })
        .exactOptional(),
      parentDocumentId: z
        .uuid()
        .meta({
          description: 'Identifier for the parent document the document should be copied to',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
