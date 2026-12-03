import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const journalS3ExportsHandler = new Hono().get(
  '/journal-s3-exports',
  sValidator(
    'query',
    v.partial(
      v.object({
        max_results: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        next_token: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z-0-9+\/=]+$/),
          v.minCodePoints(4),
          v.maxCodePoints(1024),
        ),
        MaxResults: v.string(),
        NextToken: v.string(),
      }),
    ),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
