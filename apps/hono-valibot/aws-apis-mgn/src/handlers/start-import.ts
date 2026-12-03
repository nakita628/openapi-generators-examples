import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3BucketNameSchema, AccountIDSchema, S3KeySchema } from '../components'

export const startImportHandler = new Hono().post(
  '/StartImport',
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
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Start import request client token.'),
        ),
      ),
      s3BucketSource: v.pipe(
        v.partial(
          v.object({
            s3Bucket: v.intersect([
              S3BucketNameSchema,
              v.pipe(v.any(), v.description('S3 bucket source s3 bucket.')),
            ]),
            s3BucketOwner: v.intersect([
              AccountIDSchema,
              v.pipe(v.any(), v.description('S3 bucket source s3 bucket owner.')),
            ]),
            s3Key: v.intersect([
              S3KeySchema,
              v.pipe(v.any(), v.description('S3 bucket source s3 key.')),
            ]),
          }),
        ),
        v.description('S3 bucket source.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
