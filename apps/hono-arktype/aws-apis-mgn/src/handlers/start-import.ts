import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { S3BucketNameSchema, AccountIDSchema, S3KeySchema } from '../components'

export const startImportHandler = new Hono().post(
  '/StartImport',
  sValidator(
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
  sValidator(
    'json',
    type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Start import request client token.'),
      s3BucketSource: type({
        's3Bucket?': type(S3BucketNameSchema).and(
          type('unknown').describe('S3 bucket source s3 bucket.'),
        ),
        's3BucketOwner?': type(AccountIDSchema).and(
          type('unknown').describe('S3 bucket source s3 bucket owner.'),
        ),
        's3Key?': type(S3KeySchema).and(type('unknown').describe('S3 bucket source s3 key.')),
      }).describe('S3 bucket source.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
