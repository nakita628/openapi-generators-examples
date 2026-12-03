import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                custom_file: type({ id: 'string', url: 'string', '+': 'reject' }),
                'errors?': 'string[]',
                status: "'success' | 'error'",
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
    type({
      cache_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
