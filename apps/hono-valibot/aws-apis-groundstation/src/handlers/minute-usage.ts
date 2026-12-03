import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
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
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        v.description('The month being requested, with a value of 1-12.'),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2018), v.maxValue(3000)),
        v.description('The year being requested, in the format of YYYY.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
