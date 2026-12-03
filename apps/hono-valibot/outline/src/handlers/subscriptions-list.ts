import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema } from '../components'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        event: v.pipe(
          v.literal('documents'),
          v.description('The type of event that is subscribed to.'),
        ),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            ),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
            ),
          ),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
