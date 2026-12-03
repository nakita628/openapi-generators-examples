import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
  sValidator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      detach: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether to detach the document from the collection'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
