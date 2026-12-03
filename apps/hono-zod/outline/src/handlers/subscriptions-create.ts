import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  sValidator(
    'json',
    z.object({
      event: z.literal('documents').meta({ description: 'The type of event to subscribe to.' }),
      documentId: z
        .string()
        .meta({
          description:
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
