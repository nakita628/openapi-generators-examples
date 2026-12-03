import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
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
      detach: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to detach the document from the collection' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
