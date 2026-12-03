import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    fields: Schema.StructWithRest(
                      Schema.Struct({
                        key: Schema.String,
                        policy: Schema.String,
                        'x-amz-algorithm': Schema.String,
                        'x-amz-credential': Schema.String,
                        'x-amz-date': Schema.String,
                        'x-amz-signature': Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'key',
                            'policy',
                            'x-amz-algorithm',
                            'x-amz-credential',
                            'x-amz-date',
                            'x-amz-signature',
                          ].includes(key),
                        ),
                      ),
                    ),
                    headers: Schema.Struct({}),
                    method: Schema.optionalKey(Schema.Literal('post')),
                    url: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['fields', 'headers', 'method', 'url'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'presign URL generated',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
