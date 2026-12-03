import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getQueryStatisticsHandler = new Hono().post(
  '/GetQueryStatistics',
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
      QueryId: v.pipe(
        v.pipe(v.string(), v.codePoints(36)),
        v.description('The ID of the plan query operation.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
