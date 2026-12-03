import { t, type UnwrapSchema } from 'elysia'
import { SubmissionSchema } from '../../components/schemas'

export const SubmissionsModel = {
  listSubmissionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    created_after: t.Optional(t.String()),
    created_before: t.Optional(t.String()),
    type: t.Optional(t.String()),
    include_data: t.Optional(t.Boolean()),
  }),
  listSubmissionsResponse200: t.Object(
    {
      limit: t.Number(),
      next_cursor: t.Union([t.String(), t.Null()]),
      submissions: t.Array(SubmissionSchema),
    },
    { title: 'list_submissions_response' },
  ),
  batchGeneratePdfsBody: t.Object(
    {
      metadata: t.Optional(t.Object({})),
      submissions: t.Array(
        t.Object(
          {
            css: t.Optional(t.String()),
            data: t.Object({}),
            html: t.Optional(t.String()),
            metadata: t.Optional(t.Object({})),
            template_id: t.Union([t.String(), t.Null()]),
            test: t.Optional(t.Boolean()),
          },
          { title: 'submission_data_batch_request' },
        ),
      ),
      template_id: t.Optional(t.Union([t.String(), t.Null()])),
      test: t.Optional(t.Boolean()),
    },
    {
      example: {
        metadata: { job_id: 54321 },
        submissions: [
          {
            data: { first_name: 'Johnny', last_name: 'Smith' },
            metadata: { submission_number: 1 },
            template_id: 'tpl_000000000000000001',
            test: false,
          },
          {
            data: { first_name: 'Jane', last_name: 'Doe' },
            metadata: { submission_number: 2 },
            template_id: 'tpl_000000000000000001',
          },
        ],
        template_id: null,
        test: true,
      },
      title: 'submission_batch_data',
    },
  ),
  batchGeneratePdfsResponse200: t.Object(
    {
      error: t.Optional(t.String()),
      errors: t.Optional(t.Array(t.String())),
      status: t.UnionEnum(['success', 'error'], { default: undefined }),
      submission_batch: t.Object(
        {
          completion_percentage: t.Integer({ maximum: 9007199254740991 }),
          error_count: t.Integer({ maximum: 9007199254740991 }),
          id: t.String(),
          metadata: t.Object({}),
          pending_count: t.Integer({ maximum: 9007199254740991 }),
          processed_at: t.Union([t.String(), t.Null()]),
          state: t.UnionEnum(['pending', 'processed', 'error'], { default: undefined }),
          submissions: t.Optional(t.Array(SubmissionSchema)),
          total_count: t.Integer({ maximum: 9007199254740991 }),
        },
        { title: 'submission_batch' },
      ),
      submissions: t.Array(
        t.Object(
          {
            errors: t.Optional(t.Array(t.String())),
            status: t.UnionEnum(['success', 'error', 'valid_but_not_saved'], {
              default: undefined,
            }),
            submission: t.Optional(SubmissionSchema),
          },
          { title: 'create_submission_batch_submissions_response' },
        ),
      ),
    },
    { title: 'create_submission_batch_response' },
  ),
  batchGeneratePdfsResponse201: t.Object(
    {
      error: t.Optional(t.String()),
      errors: t.Optional(t.Array(t.String())),
      status: t.UnionEnum(['success', 'error'], { default: undefined }),
      submission_batch: t.Object(
        {
          completion_percentage: t.Integer({ maximum: 9007199254740991 }),
          error_count: t.Integer({ maximum: 9007199254740991 }),
          id: t.String(),
          metadata: t.Object({}),
          pending_count: t.Integer({ maximum: 9007199254740991 }),
          processed_at: t.Union([t.String(), t.Null()]),
          state: t.UnionEnum(['pending', 'processed', 'error'], { default: undefined }),
          submissions: t.Optional(t.Array(SubmissionSchema)),
          total_count: t.Integer({ maximum: 9007199254740991 }),
        },
        { title: 'submission_batch' },
      ),
      submissions: t.Array(
        t.Object(
          {
            errors: t.Optional(t.Array(t.String())),
            status: t.UnionEnum(['success', 'error', 'valid_but_not_saved'], {
              default: undefined,
            }),
            submission: t.Optional(SubmissionSchema),
          },
          { title: 'create_submission_batch_submissions_response' },
        ),
      ),
    },
    { title: 'create_submission_batch_response' },
  ),
  getSubmissionBatchParams: t.Object({ submission_batch_id: t.String() }),
  getSubmissionBatchQuery: t.Object({ include_submissions: t.Optional(t.Boolean()) }),
  getSubmissionBatchResponse200: t.Object(
    {
      completion_percentage: t.Integer({ maximum: 9007199254740991 }),
      error_count: t.Integer({ maximum: 9007199254740991 }),
      id: t.String(),
      metadata: t.Object({}),
      pending_count: t.Integer({ maximum: 9007199254740991 }),
      processed_at: t.Union([t.String(), t.Null()]),
      state: t.UnionEnum(['pending', 'processed', 'error'], { default: undefined }),
      submissions: t.Optional(t.Array(SubmissionSchema)),
      total_count: t.Integer({ maximum: 9007199254740991 }),
    },
    { title: 'submission_batch' },
  ),
  getSubmissionParams: t.Object({ submission_id: t.String() }),
  getSubmissionQuery: t.Object({ include_data: t.Optional(t.Boolean()) }),
  expireSubmissionParams: t.Object({ submission_id: t.String() }),
} as const

export type SubmissionsModel = {
  [k in keyof typeof SubmissionsModel]: UnwrapSchema<(typeof SubmissionsModel)[k]>
}
