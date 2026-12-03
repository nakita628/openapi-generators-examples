import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const describeTransactionHandler = new Hono().post(
  '/DescribeTransaction',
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
      TransactionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The transaction for which to return status.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
