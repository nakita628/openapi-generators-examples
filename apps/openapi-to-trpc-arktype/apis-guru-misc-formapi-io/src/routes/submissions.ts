import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissions: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number',
        'created_after?': 'string',
        'created_before?': 'string',
        'type?': 'string',
        'include_data?': 'boolean',
      }),
    )
    .output(
      type({
        limit: 'number',
        next_cursor: 'string | null',
        submissions: type(SubmissionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubmissionsBatches: t.procedure
    .input(
      type({
        'metadata?': type({}),
        submissions: type(
          type({
            'css?': 'string',
            data: type({}),
            'html?': 'string',
            'metadata?': type({}),
            template_id: 'string | null',
            'test?': 'boolean',
          }),
        ).array(),
        'template_id?': 'string | null',
        'test?': 'boolean',
      }),
    )
    .output(
      type({
        'error?': 'string',
        'errors?': 'string[]',
        status: "'success' | 'error'",
        submission_batch: type({
          completion_percentage: 'number.integer',
          error_count: 'number.integer',
          id: 'string',
          metadata: type({}),
          pending_count: 'number.integer',
          processed_at: 'string | null',
          state: "'pending' | 'processed' | 'error'",
          'submissions?': type(SubmissionSchema).array(),
          total_count: 'number.integer',
        }),
        submissions: type(
          type({
            'errors?': 'string[]',
            status: "'success' | 'error' | 'valid_but_not_saved'",
            'submission?': SubmissionSchema,
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsBatchesSubmissionBatchId: t.procedure
    .input(type({ submission_batch_id: 'string', 'include_submissions?': 'boolean' }))
    .output(
      type({
        completion_percentage: 'number.integer',
        error_count: 'number.integer',
        id: 'string',
        metadata: type({}),
        pending_count: 'number.integer',
        processed_at: 'string | null',
        state: "'pending' | 'processed' | 'error'",
        'submissions?': type(SubmissionSchema).array(),
        total_count: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsSubmissionId: t.procedure
    .input(type({ submission_id: 'string', 'include_data?': 'boolean' }))
    .output(SubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(type({ submission_id: 'string' }))
    .output(SubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
