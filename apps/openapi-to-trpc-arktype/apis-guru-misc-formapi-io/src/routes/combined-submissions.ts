import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsRouter = t.router({
  getCombinedSubmissions: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(
      type(
        type({
          'actions?': type(CombinedSubmissionActionSchema).array(),
          'download_url?': 'string | null',
          'error_message?': 'string | null',
          expired: 'boolean',
          'expires_at?': 'string | null',
          'expires_in?': 'number.integer | null',
          id: 'string',
          'metadata?': type({}),
          'password?': 'string | null',
          'pdf_hash?': 'string | null',
          source_pdfs: type(
            type(
              type({
                id: 'string',
                type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
                '+': 'reject',
              }),
            ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
          ).array(),
          state: "'pending' | 'processed' | 'error'",
          submission_ids: 'string[]',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCombinedSubmissions: t.procedure
    .input(
      type({
        'expires_in?': 'number.integer',
        'metadata?': type({}),
        'password?': 'string',
        submission_ids: 'string[]',
        'test?': 'boolean',
      }),
    )
    .output(
      type({
        combined_submission: type({
          'actions?': type(CombinedSubmissionActionSchema).array(),
          'download_url?': 'string | null',
          'error_message?': 'string | null',
          expired: 'boolean',
          'expires_at?': 'string | null',
          'expires_in?': 'number.integer | null',
          id: 'string',
          'metadata?': type({}),
          'password?': 'string | null',
          'pdf_hash?': 'string | null',
          source_pdfs: type(
            type(
              type({
                id: 'string',
                type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
                '+': 'reject',
              }),
            ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
          ).array(),
          state: "'pending' | 'processed' | 'error'",
          submission_ids: 'string[]',
        }),
        'errors?': 'string[]',
        status: "'success' | 'error'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCombinedSubmissionsCombinedSubmissionId: t.procedure
    .input(type({ combined_submission_id: 'string' }))
    .output(
      type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCombinedSubmissionsCombinedSubmissionId: t.procedure
    .input(type({ combined_submission_id: 'string' }))
    .output(
      type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
