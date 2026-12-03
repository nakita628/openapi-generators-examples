import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  sValidator(
    'json',
    z.object({
      event: z
        .literal('documents')
        .meta({ description: 'The type of event that is subscribed to.' }),
      documentId: z
        .string()
        .meta({
          description:
            'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'The subscribed collection. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
