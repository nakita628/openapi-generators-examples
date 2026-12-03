import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        event: z
          .literal('documents')
          .meta({ description: 'The type of event that is subscribed to.' }),
        documentId: z
          .string()
          .meta({
            description:
              'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
