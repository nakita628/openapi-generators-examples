import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  sValidator(
    'json',
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The remote URL to fetch the file from.'),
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
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('An optional client-generated identifier for the attachment.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
