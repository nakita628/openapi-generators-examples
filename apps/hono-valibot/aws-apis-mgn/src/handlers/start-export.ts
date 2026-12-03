import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const startExportHandler = new Hono().post(
  '/StartExport',
  sValidator(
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
  sValidator(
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
