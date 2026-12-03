import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  tbValidator(
    'json',
    Type.Object(
      {
        delete_custom_files: Type.Optional(Type.Boolean()),
        expires_in: Type.Optional(Type.Integer()),
        metadata: Type.Optional(Type.Object({})),
        password: Type.Optional(Type.String()),
        source_pdfs: Type.Array(
          Type.Union([
            Type.Object(
              {
                id: Type.String(),
                type: Type.Union([
                  Type.Literal('submission'),
                  Type.Literal('combined_submission'),
                  Type.Literal('template'),
                  Type.Literal('custom_file'),
                ]),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              { type: Type.Literal('url'), url: Type.String({ format: 'uri' }) },
              { additionalProperties: false },
            ),
          ]),
        ),
        test: Type.Optional(Type.Boolean()),
      },
      {
        additionalProperties: false,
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
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
