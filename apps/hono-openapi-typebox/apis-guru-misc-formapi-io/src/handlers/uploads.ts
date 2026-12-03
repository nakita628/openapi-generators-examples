import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthenticationErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    fields: Type.Object(
                      {
                        key: Type.String(),
                        policy: Type.String(),
                        'x-amz-algorithm': Type.String(),
                        'x-amz-credential': Type.String(),
                        'x-amz-date': Type.String(),
                        'x-amz-signature': Type.String(),
                      },
                      { additionalProperties: false },
                    ),
                    headers: Type.Object({}),
                    method: Type.Optional(Type.Literal('post')),
                    url: Type.String(),
                  },
                  { additionalProperties: false },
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
            schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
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
