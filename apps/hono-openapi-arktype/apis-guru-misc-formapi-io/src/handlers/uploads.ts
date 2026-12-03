import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { AuthenticationErrorSchema } from '../components'

export const uploadsHandler = new Hono().get(
  '/uploads/presign',
  describeRoute({
    operationId: 'getPresignUrl',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  fields: {
                    key: 'ed9424dccf185f3835df4e9e1da0ca0b',
                    policy:
                      'eyJleHBpcmF0aW9uIjoiMjAxOS0xMC0wNVQxNDowMDowMFoiLCJjb25kaXRpb25zIjpbeyJidWNrZXQiOiJ0ZXN0LWJ1Y2tldCJ9LHsia2V5IjoiZWQ5NDI0ZGNjZjE4NWYzODM1ZGY0ZTllMWRhMGNhMGIifSx7IngtYW16LWNyZWRlbnRpYWwiOiIxMjM0NTY3ODkvMjAxOTEwMDUvdXMtZWFzdC0xL3MzL2F3czRfcmVxdWVzdCJ9LHsieC1hbXotYWxnb3JpdGhtIjoiQVdTNC1ITUFDLVNIQTI1NiJ9LHsieC1hbXotZGF0ZSI6IjIwMTkxMDA1VDEzMDAwMFoifV19',
                    'x-amz-algorithm': 'AWS4-HMAC-SHA256',
                    'x-amz-credential': '123456789/20191005/us-east-1/s3/aws4_request',
                    'x-amz-date': '20191005T130000Z',
                    'x-amz-signature':
                      '6b715e441bd7ea5beec87f8415230a600be6dfd76b8f89103137618dca959fac',
                  },
                  headers: {},
                  method: 'post',
                  url: 'https://test-bucket.s3.amazonaws.com',
                },
              },
            },
            schema: resolver(
              type({
                fields: type({
                  key: 'string',
                  policy: 'string',
                  'x-amz-algorithm': 'string',
                  'x-amz-credential': 'string',
                  'x-amz-date': 'string',
                  'x-amz-signature': 'string',
                  '+': 'reject',
                }),
                headers: type({}),
                'method?': "'post'",
                url: 'string',
                '+': 'reject',
              }),
            ),
          },
        },
        description: 'presign URL generated',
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
    summary: 'Get a presigned URL so that you can upload a file to our AWS S3 bucket',
    tags: ['PDF'],
  }),
  (c) => { throw new Error('Not implemented') },
)
