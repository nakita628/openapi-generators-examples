import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  sValidator(
    'json',
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the file attachment.'),
        v.metadata({ examples: ['image.png'] }),
      ),
      documentId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the associated document, if any.'),
        ),
      ),
      contentType: v.pipe(
        v.string(),
        v.description('MIME type of the file attachment.'),
        v.metadata({ examples: ['image/png'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Size of the file attachment in bytes.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
