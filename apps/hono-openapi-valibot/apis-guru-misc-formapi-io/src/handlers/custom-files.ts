import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AuthenticationErrorSchema } from '../components'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  describeRoute({
    operationId: 'createCustomFileFromUpload',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  custom_file: {
                    id: 'cfi_000000000000000001',
                    url: '/uploads/test/store/acc_000000000000000001/custom_files/cfi_000000000000000001.pdf',
                  },
                  status: 'success',
                },
              },
            },
            schema: resolver(
              v.object({
                custom_file: v.strictObject({ id: v.string(), url: v.string() }),
                errors: v.optional(v.array(v.string())),
                status: v.picklist(['success', 'error']),
              }),
            ),
          },
        },
        description: 'returns the custom file',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(AuthenticationErrorSchema),
          },
        },
        description: 'authentication failed',
      },
    },
    security: [{ api_token_basic: [] }],
    summary: 'Create a new custom file from a cached presign upload',
    tags: ['PDF'],
  }),
  validator(
    'json',
    v.pipe(
      v.strictObject({ cache_id: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.metadata({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
