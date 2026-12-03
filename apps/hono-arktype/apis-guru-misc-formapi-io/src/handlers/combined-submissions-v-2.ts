import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  sValidator(
    'json',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
