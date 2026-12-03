import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  sValidator(
    'json',
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        shareId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
