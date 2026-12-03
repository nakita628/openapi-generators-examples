import { t, type UnwrapSchema } from 'elysia'
import { CombinedSubmissionActionSchema } from '../../components/schemas'

export const CombinedSubmissionsModel = {
  listCombinedSubmissionsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  listCombinedSubmissionsResponse200: t.Array(
    t.Object(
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
    { title: 'combined_submissions' },
  ),
  combineSubmissionsBody: t.Object(
    {
      expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      metadata: t.Optional(t.Object({})),
      password: t.Optional(t.String()),
      submission_ids: t.Array(t.String()),
      test: t.Optional(t.Boolean()),
    },
    {
      example: {
        expires_in: 300,
        metadata: { bar: 'baz', foo: 123 },
        password: 'p@ssword',
        submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
      },
      title: 'combined_submission_data',
    },
  ),
  combineSubmissionsResponse201: t.Object(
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
  getCombinedSubmissionParams: t.Object({ combined_submission_id: t.String() }),
  getCombinedSubmissionResponse200: t.Object(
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
      state: t.UnionEnum(['pending', 'processed', 'error'], { default: undefined }),
      submission_ids: t.Array(t.String()),
    },
    { title: 'combined_submission' },
  ),
  expireCombinedSubmissionParams: t.Object({ combined_submission_id: t.String() }),
  expireCombinedSubmissionResponse200: t.Object(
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
      state: t.UnionEnum(['pending', 'processed', 'error'], { default: undefined }),
      submission_ids: t.Array(t.String()),
    },
    { title: 'combined_submission' },
  ),
} as const

export type CombinedSubmissionsModel = {
  [k in keyof typeof CombinedSubmissionsModel]: UnwrapSchema<(typeof CombinedSubmissionsModel)[k]>
}
