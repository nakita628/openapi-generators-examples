import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const policyTargetsHandler = new Hono().post(
  '/policy-targets/:policyName',
  sValidator(
    'param',
    v.object({
      policyName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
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
