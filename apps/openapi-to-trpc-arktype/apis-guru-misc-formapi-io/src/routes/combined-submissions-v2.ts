import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsV2Router = t.router({
  postCombinedSubmissionsV2: t.procedure
    .input(
      type({
        'delete_custom_files?': 'boolean',
        'expires_in?': 'number.integer',
        'metadata?': type({}),
        'password?': 'string',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        'test?': 'boolean',
        '+': 'reject',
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
})
