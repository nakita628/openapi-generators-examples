import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentsDeleteHandler = new Hono().post(
  '/documents.delete',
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
      permanent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
