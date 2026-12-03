import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      s3Bucket: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.\-_]{1,255}$/)),
        v.description('Start export request s3 bucket.'),
      ),
      s3BucketOwner: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[0-9]{12,}/), v.codePoints(12)),
          v.description('Start export request s3 bucket owner.'),
        ),
      ),
      s3Key: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\x00]{1,1020}\.csv$/)),
        v.description('Start export request s3key.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
