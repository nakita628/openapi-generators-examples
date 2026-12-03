import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  sValidator(
    'json',
    v.object({
      event: v.pipe(v.literal('documents'), v.description('The type of event to subscribe to.')),
      documentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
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
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
