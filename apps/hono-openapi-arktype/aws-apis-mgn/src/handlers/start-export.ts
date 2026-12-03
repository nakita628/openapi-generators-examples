import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
  StartExportResponseSchema,
} from '../components'

export const startExportHandler = new Hono().post(
  '/StartExport',
  describeRoute({
    operationId: 'StartExport',
    description: 'Start export.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartExportResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      s3Bucket: type('string')
        .and(/^[a-zA-Z0-9.\-_]{1,255}$/)
        .describe('Start export request s3 bucket.'),
      's3BucketOwner?': type('string')
        .and(/[0-9]{12,}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('Start export request s3 bucket owner.'),
      s3Key: type('string')
        .and(/^[^\x00]{1,1020}\.csv$/)
        .describe('Start export request s3key.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
