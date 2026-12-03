import { t, type UnwrapSchema } from 'elysia'
import { CombinedSubmissionActionSchema } from '../../components/schemas'

export const CombinedSubmissionsV2Model = {
  combinePdfsBody: t.Object(
    {
      delete_custom_files: t.Optional(t.Boolean()),
      expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      metadata: t.Optional(t.Object({})),
      password: t.Optional(t.String()),
      source_pdfs: t.Array(
        t.Union([
          t.Object(
            {
              id: t.String(),
              type: t.UnionEnum(['submission', 'combined_submission', 'template', 'custom_file'], {
                default: undefined,
              }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            { type: t.Literal('url'), url: t.String({ format: 'uri' }) },
            { additionalProperties: false },
          ),
        ]),
      ),
      test: t.Optional(t.Boolean()),
    },
    {
      additionalProperties: false,
      example: {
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
      title: 'combine_pdfs_data',
    },
  ),
  combinePdfsResponse201: t.Object(
    {
      combined_submission: t.Object(
        {
          actions: t.Optional(t.Array(CombinedSubmissionActionSchema)),
          download_url: t.Optional(t.Union([t.String(), t.Null()])),
          error_message: t.Optional(t.Union([t.String(), t.Null()])),
          expired: t.Boolean(),
          expires_at: t.Optional(t.Union([t.String(), t.Null()])),
          expires_in: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
          id: t.String(),
          metadata: t.Optional(t.Object({})),
          password: t.Optional(t.Union([t.String(), t.Null()])),
          pdf_hash: t.Optional(t.Union([t.String(), t.Null()])),
          source_pdfs: t.Array(
            t.Union([
              t.Object(
                {
                  id: t.String(),
                  type: t.UnionEnum(
                    ['submission', 'combined_submission', 'template', 'custom_file'],
                    { default: undefined },
                  ),
                },
                { additionalProperties: false },
              ),
              t.Object(
                { type: t.Literal('url'), url: t.String({ format: 'uri' }) },
                { additionalProperties: false },
              ),
            ]),
          ),
          state: t.UnionEnum(['pending', 'processed', 'error'], { default: undefined }),
          submission_ids: t.Array(t.String()),
        },
        { title: 'combined_submission' },
      ),
      errors: t.Optional(t.Array(t.String())),
      status: t.UnionEnum(['success', 'error'], { default: undefined }),
    },
    { title: 'create_combined_submission_response' },
  ),
} as const

export type CombinedSubmissionsV2Model = {
  [k in keyof typeof CombinedSubmissionsV2Model]: UnwrapSchema<
    (typeof CombinedSubmissionsV2Model)[k]
  >
}
