import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  sValidator(
    'json',
    z
      .strictObject({
        delete_custom_files: z.boolean().exactOptional(),
        expires_in: z.int().exactOptional(),
        metadata: z.object({}).exactOptional(),
        password: z.string().exactOptional(),
        source_pdfs: z.array(
          z.xor([
            z.strictObject({
              id: z.string(),
              type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            z.strictObject({ type: z.literal('url'), url: z.url() }),
          ]),
        ),
        test: z.boolean().exactOptional(),
      })
      .meta({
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
  (c) => { throw new Error('Not implemented') },
)
