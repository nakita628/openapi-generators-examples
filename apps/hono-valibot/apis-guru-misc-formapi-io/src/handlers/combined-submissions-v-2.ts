import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  sValidator(
    'json',
    v.pipe(
      v.strictObject({
        delete_custom_files: v.optional(v.boolean()),
        expires_in: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.object({})),
        password: v.optional(v.string()),
        source_pdfs: v.array(
          v.union([
            v.strictObject({
              id: v.string(),
              type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
          ]),
        ),
        test: v.optional(v.boolean()),
      }),
      v.metadata({
        examples: [
          {
            delete_custom_files: true,
            expires_in: 300,
            metadata: { bar: 'baz', foo: 123 },
            source_pdfs: [
              { id: 'sub_000000000000000001', type: 'submission' },
              { id: 'tpl_000000000000000001', type: 'template' },
              { id: 'sub_000000000000000002', type: 'submission' },
              { id: 'cfi_0000000000000000000000001', type: 'custom_file' },
              { id: 'com_000000000000000001', type: 'combined_submission' },
              { type: 'url', url: 'http://example.com/test-pdf.pdf' },
            ],
          },
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
