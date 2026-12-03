import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsMoveHandler = new Hono().post(
  '/documents.move',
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
      collectionId: z.uuid().exactOptional(),
      parentDocumentId: z.uuid().exactOptional(),
      index: z
        .number()
        .meta({ description: 'The position index in the collection structure' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
